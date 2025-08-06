async function buscarUsuario() {
  const nomeUsuario = document.getElementById('usuario').value.trim();
  const perfilDiv = document.getElementById('perfil');
  const erroDiv = document.getElementById('erro');
  perfilDiv.innerHTML = '';
  erroDiv.textContent = '';

  if (!nomeUsuario) {
    erroDiv.textContent = 'Por favor, digite um nome de usuário.';
    return;
  }

  try {
    const resposta = await fetch(`https://api.github.com/users/${nomeUsuario}`);

    if (!resposta.ok) {
      throw new Error('Usuário não encontrado');
    }

    const dados = await resposta.json();

    perfilDiv.innerHTML = `
      <img src="${dados.avatar_url}" alt="Avatar">
      <h2>${dados.name || 'Sem nome'}</h2>
      <p>${dados.bio || 'Sem bio'}</p>
    `;
  } catch (erro) {
    erroDiv.textContent = erro.message;
  }
}
