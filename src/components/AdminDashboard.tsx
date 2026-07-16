"use client";

import { useState, useRef } from "react";
import { Product, ProductImage } from "@/types/product";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "7px 10px",
  fontSize: "13px",
  border: "1px solid #E5E5E5",
  backgroundColor: "#FFFFFF",
  color: "#16161A",
  outline: "none",
  fontFamily: "system-ui, sans-serif",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 500,
  color: "#16161A",
  marginBottom: "4px",
  fontFamily: "system-ui, sans-serif",
};

const EMPTY_FORM = {
  name: "",
  description: "",
  category: "",
  material: "",
  dimensions: "",
  printTime: "",
  price: "",
  featured: false,
  available: true,
};

interface Props {
  initialProducts: Product[];
}

export default function AdminDashboard({ initialProducts }: Props) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef = useRef<HTMLInputElement>(null);

  async function refreshProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  function openNew() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImages([]);
    setError("");
    setShowForm(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setForm({
      name: p.name,
      description: p.description,
      category: p.category,
      material: p.material,
      dimensions: p.dimensions,
      printTime: p.printTime,
      price: String(p.price),
      featured: p.featured,
      available: p.available,
    });
    setImages(p.images);
    setError("");
    setShowForm(true);
  }

  async function handleUpload() {
    const file = fileRef.current?.files?.[0];
    const alt = altRef.current?.value?.trim();
    if (!file) return setError("Select a file first.");
    if (!alt) return setError("Alt text is required.");

    setUploading(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("alt", alt);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);

    if (!res.ok) return setError(data.error ?? "Upload failed");
    setImages((prev) => [...prev, { url: data.url, alt: data.alt }]);
    if (fileRef.current) fileRef.current.value = "";
    if (altRef.current) altRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      images,
      ...(editing ? { id: editing.id } : {}),
    };

    const res = await fetch("/api/products", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) return setError(data.error ?? "Save failed");
    await refreshProducts();
    setShowForm(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/products?id=${id}`, { method: "DELETE" });
    await refreshProducts();
  }

  async function toggleAvailable(p: Product) {
    await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: p.id, available: !p.available }),
    });
    await refreshProducts();
  }

  return (
    <div>
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        <h1 style={{ fontSize: "20px", fontWeight: 600, color: "#16161A" }}>
          Products ({products.length})
        </h1>
        <button
          onClick={openNew}
          style={{
            fontSize: "13px",
            padding: "7px 16px",
            backgroundColor: "#2546E0",
            color: "#FFFFFF",
            border: "none",
            cursor: "pointer",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          + New product
        </button>
      </div>

      {/* Product table */}
      {!showForm && (
        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E5E5", overflow: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #E5E5E5", backgroundColor: "#F8F8F8" }}>
                {["Name", "Category", "Material", "Price", "Featured", "Available", "Actions"].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 12px",
                      textAlign: "left",
                      fontWeight: 500,
                      color: "#6B6B68",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    borderBottom: i < products.length - 1 ? "1px solid #E5E5E5" : "none",
                  }}
                >
                  <td style={{ padding: "10px 12px", color: "#16161A", fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: "10px 12px", color: "#6B6B68" }}>{p.category}</td>
                  <td style={{ padding: "10px 12px", color: "#6B6B68", fontFamily: "monospace" }}>
                    {p.material}
                  </td>
                  <td style={{ padding: "10px 12px", color: "#16161A", fontFamily: "monospace" }}>
                    ₹{p.price.toLocaleString("en-IN")}
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <span
                      style={{
                        display: "inline-block",
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: p.featured ? "#E8973A" : "#DAD7CF",
                      }}
                    />
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <button
                      onClick={() => toggleAvailable(p)}
                      style={{
                        fontSize: "12px",
                        padding: "2px 8px",
                        border: "1px solid",
                        borderColor: p.available ? "#22C55E" : "#E5E5E5",
                        color: p.available ? "#15803D" : "#6B6B68",
                        backgroundColor: "transparent",
                        cursor: "pointer",
                        fontFamily: "system-ui, sans-serif",
                      }}
                    >
                      {p.available ? "Live" : "Hidden"}
                    </button>
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => openEdit(p)}
                        style={{
                          fontSize: "12px",
                          color: "#2546E0",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                          fontFamily: "system-ui, sans-serif",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        style={{
                          fontSize: "12px",
                          color: "#DC2626",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          padding: 0,
                          fontFamily: "system-ui, sans-serif",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: "24px", textAlign: "center", color: "#6B6B68" }}>
                    No products yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Product form */}
      {showForm && (
        <div style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E5E5", padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "16px", fontWeight: 600, color: "#16161A" }}>
              {editing ? "Edit product" : "New product"}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              style={{ fontSize: "13px", color: "#6B6B68", background: "none", border: "none", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>

          {error && (
            <div
              style={{
                backgroundColor: "#FEF2F2",
                border: "1px solid #FECACA",
                color: "#DC2626",
                padding: "8px 12px",
                fontSize: "13px",
                marginBottom: "16px",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Category *</label>
                <input
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="Desk, Home, Organization…"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Material *</label>
                <input
                  required
                  value={form.material}
                  onChange={(e) => setForm({ ...form, material: e.target.value })}
                  placeholder="PLA+, PETG, ASA…"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Dimensions *</label>
                <input
                  required
                  value={form.dimensions}
                  onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                  placeholder="120 × 40 × 30 mm"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Print time *</label>
                <input
                  required
                  value={form.printTime}
                  onChange={(e) => setForm({ ...form, printTime: e.target.value })}
                  placeholder="3h 20m"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Price (₹) *</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  style={inputStyle}
                />
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={labelStyle}>Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <div style={{ display: "flex", gap: "24px", marginBottom: "20px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                Featured
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(e) => setForm({ ...form, available: e.target.checked })}
                />
                Available (show on site)
              </label>
            </div>

            {/* Image upload */}
            <div
              style={{
                border: "1px solid #E5E5E5",
                padding: "16px",
                marginBottom: "20px",
                backgroundColor: "#F8F8F8",
              }}
            >
              <p style={{ fontSize: "12px", fontWeight: 500, color: "#16161A", marginBottom: "12px" }}>
                Images
              </p>

              {images.length > 0 && (
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
                  {images.map((img, i) => (
                    <div key={i} style={{ position: "relative" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={img.alt}
                        style={{ width: "72px", height: "72px", objectFit: "cover", border: "1px solid #E5E5E5" }}
                      />
                      <button
                        type="button"
                        onClick={() => setImages(images.filter((_, j) => j !== i))}
                        style={{
                          position: "absolute",
                          top: "2px",
                          right: "2px",
                          backgroundColor: "#16161A",
                          color: "#FFFFFF",
                          border: "none",
                          width: "16px",
                          height: "16px",
                          fontSize: "10px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        aria-label="Remove image"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <div>
                  <label style={{ ...labelStyle, fontSize: "11px" }}>Alt text (required) *</label>
                  <input ref={altRef} placeholder="Describe the image" style={{ ...inputStyle, width: "240px" }} />
                </div>
                <div style={{ alignSelf: "flex-end" }}>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    style={{ fontSize: "12px" }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={uploading}
                  style={{
                    alignSelf: "flex-end",
                    fontSize: "12px",
                    padding: "7px 12px",
                    backgroundColor: uploading ? "#DAD7CF" : "#16161A",
                    color: "#FFFFFF",
                    border: "none",
                    cursor: uploading ? "default" : "pointer",
                    fontFamily: "system-ui, sans-serif",
                  }}
                >
                  {uploading ? "Uploading…" : "Upload"}
                </button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                type="submit"
                disabled={saving}
                style={{
                  fontSize: "13px",
                  padding: "8px 20px",
                  backgroundColor: saving ? "#DAD7CF" : "#2546E0",
                  color: "#FFFFFF",
                  border: "none",
                  cursor: saving ? "default" : "pointer",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {saving ? "Saving…" : editing ? "Save changes" : "Create product"}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  fontSize: "13px",
                  padding: "8px 16px",
                  backgroundColor: "transparent",
                  border: "1px solid #E5E5E5",
                  color: "#6B6B68",
                  cursor: "pointer",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
