function App() {
  const linguagens = ['JavaScript', 'Python', 'Java', 'C#'];
  return (
    <div>
      <Titulo texto="Aula 13 - Componentes em React" />
      <p>Exemplo de composição de componentes:</p>
      <Lista itens={linguagens} />
    </div>
  );
}