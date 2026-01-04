// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    total: 0,
    low: 0,
    stock: 0,
    last: [],
  });

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Carga métricas del dashboard
  const loadDashboard = async () => {
    setLoading(true);
    setMsg("");

    try {
      // OJO: usamos /products porque ya existe y está funcionando
      const res = await api.get("/products");
      const products = res.data || [];

      // total productos
      const total = products.length;

      // stock bajo = stock <= min_stock
      const low = products.filter((p) => Number(p.stock) <= Number(p.min_stock)).length;

      // stock total = suma de stock
      const stock = products.reduce((acc, p) => acc + Number(p.stock || 0), 0);

      // últimos 5 productos (ordenados por id desc)
      const last = [...products]
        .sort((a, b) => Number(b.id) - Number(a.id))
        .slice(0, 5);

      setStats({ total, low, stock, last });
    } catch (e) {
      setMsg("No se pudo cargar productos");
      setStats({ total: 0, low: 0, stock: 0, last: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="m-0">Dashboard</h1>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-primary" onClick={loadDashboard} disabled={loading}>
            Recargar
          </button>

          {/* ✅ ESTE es el botón que te faltaba en el Dashboard */}
          <button
            className="btn btn-success"
            onClick={() => navigate("/products?add=1")}
            title="Ir a Inventario y abrir el formulario"
          >
            + Agregar
          </button>
        </div>
      </div>

      {/* Tarjetas */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Total productos</div>
            <div className="display-6">{stats.total}</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Stock bajo</div>
            <div className="display-6 text-danger">{stats.low}</div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <div className="text-muted">Stock total</div>
            <div className="display-6">{stats.stock}</div>
          </div>
        </div>
      </div>

      {/* Últimos productos */}
      <div className="card p-3">
        <h5 className="mb-3">Últimos productos</h5>

        {msg && <div className="alert alert-warning">{msg}</div>}

        {loading ? (
          <div>Cargando...</div>
        ) : stats.last.length === 0 ? (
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
                  <th>Min</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {stats.last.map((p) => {
                  const low = Number(p.stock) <= Number(p.min_stock);
                  return (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.sku}</td>
                      <td>{p.name}</td>
                      <td>{p.category || "-"}</td>
                      <td>{Number(p.price || 0).toFixed(2)}</td>
                      <td className={low ? "text-danger fw-bold" : ""}>{p.stock}</td>
                      <td>{p.min_stock}</td>
                      <td>
                        {low ? (
                          <span className="badge bg-danger">Stock bajo</span>
                        ) : (
                          <span className="badge bg-success">OK</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="text-muted small">
              Mostrando los últimos 5 (el listado completo está en <b>Inventario</b>).
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
