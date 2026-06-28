const API_BASE = "http://localhost:3000";
const API_URL_USUARIO = `${API_BASE}/usuarios/1`;


async function carregarPerfil() {
  try {
    const res = await fetch(API_URL_USUARIO);
    if (!res.ok) throw new Error("Erro ao buscar perfil");
    const perfil = await res.json();

    document.getElementById("nome").textContent = perfil.nome || "";
    document.getElementById("email").textContent = perfil.email || "";
    document.getElementById("telefone").textContent = perfil.telefone || "";
    document.getElementById("cidade").textContent = perfil.cidade || "";

    
    const editNome = document.getElementById("editNome");
    if (editNome) editNome.value = perfil.nome || "";
    const editEmail = document.getElementById("editEmail");
    if (editEmail) editEmail.value = perfil.email || "";
    const editTelefone = document.getElementById("editTelefone");
    if (editTelefone) editTelefone.value = perfil.telefone || "";
    const editCidade = document.getElementById("editCidade");
    if (editCidade) editCidade.value = perfil.cidade || "";
  } catch (error) {
    console.error("Erro ao carregar perfil:", error);
  }
}

function editar() {
  const form = document.getElementById("form-edicao");
  if (form) form.classList.remove("hidden");
}

function cancelar() {
  const form = document.getElementById("form-edicao");
  if (form) form.classList.add("hidden");
}

async function salvar() {
  try {
    const perfilAtualizado = {
      nome: document.getElementById("editNome").value,
      email: document.getElementById("editEmail").value,
      telefone: document.getElementById("editTelefone").value,
      cidade: document.getElementById("editCidade").value
    };

    const res = await fetch(API_URL_USUARIO, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(perfilAtualizado)
    });

    if (!res.ok) throw new Error("Erro ao salvar perfil");

    cancelar();
    carregarPerfil();
  } catch (error) {
    console.error("Erro ao salvar perfil:", error);
    alert("Não foi possível salvar. Verifique o servidor.");
  }
}

function logout() {
  alert("Sessão encerrada!");
  window.location.href = "index.html";
}


if (window.location.pathname.endsWith("index.html") || window.location.pathname.endsWith("/")) {
  document.addEventListener("DOMContentLoaded", carregarPerfil);
}


async function carregarFavoritos() {
  try {
    
    const usuarioRes = await fetch(API_URL_USUARIO);
    if (!usuarioRes.ok) throw new Error("Erro ao buscar usuário");
    const usuario = await usuarioRes.json();

    const titulo = document.getElementById("tituloFavoritos");
    if (titulo) titulo.textContent = `Favoritos de ${usuario.nome}`;

    
    const res = await fetch(`${API_BASE}/favoritos?usuarioId=${usuario.id}`);
    if (!res.ok) throw new Error("Erro ao buscar favoritos");
    const favoritos = await res.json();

    const lista = document.getElementById("listaFavoritos");
    if (!lista) return;
    lista.innerHTML = "";

    if (favoritos.length === 0) {
      lista.innerHTML = "<li class='list-group-item text-center text-muted'>Nenhum favorito encontrado.</li>";
      return;
    }

    for (const fav of favoritos) {
      const artigoRes = await fetch(`${API_BASE}/artigos/${fav.artigoId}`);
      if (!artigoRes.ok) {
        console.warn("Artigo não encontrado:", fav.artigoId);
        continue;
      }
      const artigo = await artigoRes.json();

      const li = document.createElement("li");
      li.className = "list-group-item";

      li.innerHTML = `
        <div>
          <strong>${artigo.titulo}</strong><br>
          <small>${artigo.autor} - ${artigo.data}</small>
        </div>
        <div>
          <button class="btn btn-sm btn-primary me-2" onclick="verArtigo(${artigo.id})">Ver Artigo</button>
          <button class="btn btn-sm btn-danger" onclick="removerFavorito(${fav.id})">Remover</button>
        </div>
      `;

      lista.appendChild(li);
    }
  } catch (error) {
    console.error("Erro ao carregar favoritos:", error);
  }
}

function verArtigo(id) {
  
  alert("Abrindo artigo " + id);
}

async function removerFavorito(id) {
  try {
    const res = await fetch(`${API_BASE}/favoritos/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Erro ao remover favorito");
    
    carregarFavoritos();
  } catch (error) {
    console.error("Erro ao remover favorito:", error);
    alert("Não foi possível remover o favorito.");
  }
}
