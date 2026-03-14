export default function Pagination({ page, setPage }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button disabled={page === 0} onClick={() => setPage(page - 1)}>Anterior</button>
      <span style={{ margin: "0 10px" }}>Página {page + 1}</span>
      <button onClick={() => setPage(page + 1)}>Siguiente</button>
    </div>
  );
}