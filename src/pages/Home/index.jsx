import "./style.css";

//código javascript
function Home() {
  const users = [
    {
      id: "213v13ct2f1c3",
      name: "Gabriel",
      age: 19,
      email: "gm@email.com",
    },
    {
      id: "23213213vgvgv",
      name: "Aline",
      age: 29,
      email: "aline@gmail.com",
    },
    {
      id: "21423432hb4hubuh",
      name: "Paulo",
      age: 40,
      email: "Paulo@gmail.com",
    },
  ];

  //código html
  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="idade" name="idade" type="number" />
        <input placeholder="email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <span>{user.name}</span>
            </p>
            <p>
              Idade: <span>{user.age}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
          </div>
          <div>
            <button>
              <img />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
