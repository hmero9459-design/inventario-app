// frontend/src/pages/Products.jsx
// ✅ Pantalla completa de productos:
// - Lista con estado (OK / Stock bajo)
// - Métricas (total, stock bajo, stock total)
// - Buscador
// - Modal para Agregar y Editar
// - Eliminar

import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

export default function Products() {
  // -----------------------------
  // ESTADOS PRINCIPALES
  // -----------------------------
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Buscador
  const [search, setSearch] = useState("");

  // Modal (sirve para nuevo y editar)
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false); // true = editar, false = nuevo
  const [editingId, setEditingId] = useState(null);

  // Formulario
  const [form, setForm] = useState({
    sku: "",
    name: "",
    price: 0,
    stock: 0,
    min_stock: 0,
    category_id: "",
  });

  // -----------------------------
  // CARGA DE DATOS (API)
  // -----------------------------
  const loadCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data || []);
    } catch (e) {
      setCategories([]);
      setMsg("⚠️ No se pudieron cargar categorías (API /categories).");
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    setMsg("");
    try {
      const res = await api.get("/products");
      setProducts(res.data || []);
    } catch (e) {
      setProducts([]);
      setMsg("❌ No se pudieron cargar productos (API /products). Revisa backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Cargamos todo al entrar a la página
    loadCategories();
    loadProducts();
  }, []);

  // -----------------------------
  // MÉTRICAS (CALCULADAS)
  // -----------------------------
  const metrics = useMemo(() => {
    const total = products.length;
    const low = products.filter((p) => Number(p.stock) < Number(p.min_stock)).length;
    const stockTotal = products.reduce((acc, p) => acc + Number(p.stock || 0), 0);
    return { total, low, stockTotal };
  }, [products]);

  // -----------------------------
  // FILTRO POR BUSCADOR
  // -----------------------------
  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;

    return products.filter((p) => {
      const sku = String(p.sku || "").toLowerCase();
      const name = String(p.name || "").toLowerCase();
      const cat = String(p.category || "").toLowerCase(); // viene del backend
      return sku.includes(q) || name.includes(q) || cat.includes(q);
    });
  }, [products, search]);

  // -----------------------------
  // ABRIR MODAL NUEVO
  // -----------------------------
  const openNew = () => {
    setMsg("");
    setIsEdit(false);
    setEditingId(null);

    setForm({
      sku: "",
      name: "",
      price: 0,
      stock: 0,
      min_stock: 0,
      // Si hay categorías, ponemos la primera por defecto
      category_id: categories?.[0]?.id ? String(categories[0].id) : "",
    });

    setShowModal(true);
  };

  // -----------------------------
  // ABRIR MODAL EDITAR
  // -----------------------------
  const openEdit = (p) => {
    setMsg("");
    setIsEdit(true);
    setEditingId(p.id);

    // Importante: category_id debe existir, si el backend no lo manda, usamos string vacío
    setForm({
      sku: p.sku || "",
      name: p.name || "",
      price: Number(p.price || 0),
      stock: Number(p.stock || 0),
      min_stock: Number(p.min_stock || 0),
      category_id: p.category_id ? String(p.category_id) : "",
    });

    setShowModal(true);
  };

  // -----------------------------
  // GUARDAR (NUEVO O EDITAR)
  // -----------------------------
  const save = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      // Validaciones básicas
      if (!form.sku.trim() || !form.name.trim()) {
        return setMsg("❌ SKU y Nombre son obligatorios");
      }
      if (!form.category_id) {
        return setMsg("❌ Selecciona una categoría");
      }

      // Payload limpio al backend
      const payload = {
        sku: form.sku.trim(),
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        min_stock: Number(form.min_stock),
        category_id: Number(form.category_id),
      };

      if (isEdit && editingId) {
        // EDITAR
        await api.put(`/products/${editingId}`, payload);
        setMsg("✅ Producto actualizado");
      } else {
        // NUEVO
        await api.post("/products", payload);
        setMsg("✅ Producto guardado");
      }

      setShowModal(false);
      await loadProducts();
    } catch (err) {
      // Mostramos el mensaje que venga del backend si existe
      const backendMsg = err?.response?.data?.message;
      setMsg(backendMsg || "❌ No se pudo guardar. Revisa backend/BD.");
    }
  };

  // -----------------------------
  // ELIMINAR
  // -----------------------------
  const remove = async (id) => {
    setMsg("");
    try {
      // Confirmación simple
      const ok = confirm("¿Seguro que deseas eliminar este producto?");
      if (!ok) return;

      await api.delete(`/products/${id}`);
      setMsg("✅ Producto eliminado");
      await loadProducts();
    } catch (err) {
      const backendMsg = err?.response?.data?.message;
      setMsg(backendMsg || "❌ No se pudo eliminar. Revisa backend/BD.");
    }
  };

  // -----------------------------
  // HELPERS UI
  // -----------------------------
  const isLowStock = (p) => Number(p.stock) < Number(p.min_stock);

  // -----------------------------
  // RENDER
  // -----------------------------
  return (
    <div className="container py-4">
      {/* Encabezado */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Productos</h2>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={loadProducts}>
            Recargar
          </button>
          <button className="btn btn-success" onClick={openNew}>
            + Nuevo producto
          </button>
        </div>
      </div>

      {/* Mensajes */}
      {msg && <div className="alert alert-info">{msg}</div>}

      {/* Métricas */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Total productos</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.total}</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Stock bajo</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: metrics.low ? "#dc3545" : "inherit" }}>
              {metrics.low}
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Stock total</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{metrics.stockTotal}</div>
          </div>
        </div>
      </div>

      {/* Buscador */}
      <div className="card p-3 mb-3">
        <label className="form-label mb-2">Buscar</label>
        <input
          className="form-control"
          placeholder="Busca por SKU, nombre o categoría..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <div className="card p-3">
        {loading ? (
          <div>Cargando...</div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-muted">No hay productos para mostrar.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>SKU</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Mín</th>
                  <th>Estado</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((p) => {
                  const low = isLowStock(p);

                  return (
                    <tr key={p.id} style={low ? { background: "#fff3cd" } : undefined}>
                      <td>{p.id}</td>
                      <td>{p.sku}</td>
                      <td>{p.name}</td>
                      <td>{p.category || "-"}</td>
                      <td>{Number(p.price || 0).toFixed(2)}</td>
                      <td style={low ? { color: "#dc3545", fontWeight: 700 } : undefined}>{p.stock}</td>
                      <td>{p.min_stock}</td>
                      <td>
                        {low ? (
                          <span className="badge bg-danger">Stock bajo</span>
                        ) : (
                          <span className="badge bg-success">OK</span>
                        )}
                      </td>
                      <td className="text-end">
                        <div className="d-flex justify-content-end gap-2">
                          <button className="btn btn-outline-primary btn-sm" onClick={() => openEdit(p)}>
                            Editar
                          </button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => remove(p.id)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL (Nuevo / Editar) */}
      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ background: "rgba(0,0,0,.35)", zIndex: 9999 }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="card p-3"
            style={{ maxWidth: 520, margin: "10vh auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h5 className="mb-3">{isEdit ? "Editar producto" : "Nuevo producto"}</h5>

            <form onSubmit={save}>
              <div className="row g-2">
                <div className="col-md-6">
                  <label className="form-label">SKU</label>
                  <input
                    className="form-control"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Categoría</label>
                  <select
                    className="form-select"
                    value={form.category_id}
                    onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                    required
                  >
                    {categories.length === 0 ? (
                      <option value="">(No hay categorías)</option>
                    ) : (
                      categories.map((c) => (
                        <option key={c.id} value={String(c.id)}>
                          {c.name}
                        </option>
                      ))
                    )}
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label">Nombre</label>
                  <input
                    className="form-control"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Precio</label>
                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Stock</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Mínimo</label>
                  <input
                    type="number"
                    className="form-control"
                    value={form.min_stock}
                    onChange={(e) => setForm({ ...form, min_stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-3">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {isEdit ? "Actualizar" : "Guardar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
