//Seleciona os elementos da página
const form = document.getElementById("add-form")
const itemName = document.getElementById("item-name")
const list = document.getElementById("list")
const itemsCount = document.getElementById("items-count")
const empty = document.getElementById("empty")
const toast = document.getElementById("toast")
const toastClose = document.getElementById("toast-close")

//Guarda o temporizador do aviso para poder reiniciá-lo
let toastTimer

//Quando o formulário for enviado, adiciona o item
form.onsubmit = (event) => {
  //previne o comportamento padrão de recarregar a página
  event.preventDefault()

  //remove os espaços do começo e do fim
  const name = itemName.value.trim()

  if (name === "") {
    return alert("Digite o nome do item.")
  }

  addItem(name)

  //limpa o input e coloca o foco nele para adicionar outro item
  itemName.value = ""
  itemName.focus()
}

function addItem(name) {
  //cria o item da lista
  const item = document.createElement("li")

  //o label deixa clicar no texto para marcar o checkbox
  const label = document.createElement("label")

  //cria o checkbox para marcar como concluído
  const checkbox = document.createElement("input")
  checkbox.type = "checkbox"

  //quando marcar/desmarcar, adiciona/remove a classe "done"
  checkbox.onchange = () => {
    item.classList.toggle("done", checkbox.checked)
  }

  //cria o texto com o nome do item
  //(textContent evita que o usuário consiga injetar HTML)
  const text = document.createElement("span")
  text.textContent = name

  //cria o botão de remover com o ícone de lixeira
  const removeButton = document.createElement("button")
  removeButton.type = "button"
  removeButton.classList.add("remove-button")
  removeButton.setAttribute("aria-label", `Remover ${name}`)
  removeButton.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
    </svg>`

  removeButton.onclick = () => removeItem(item)

  //monta o item e adiciona na lista
  label.append(checkbox, text)
  item.append(label, removeButton)
  list.append(item)

  updateCount()
}

function removeItem(item) {
  item.remove()
  updateCount()
  showToast()
}

//Atualiza o contador e a mensagem de lista vazia
function updateCount() {
  const total = list.children.length

  if (total === 0) {
    itemsCount.textContent = "Nenhum item na lista"
  } else if (total === 1) {
    itemsCount.textContent = "1 item na lista"
  } else {
    itemsCount.textContent = `${total} itens na lista`
  }

  empty.classList.toggle("hidden", total > 0)
}

//Mostra o aviso de item removido por 3 segundos
function showToast() {
  toast.classList.add("show")

  //se outro item for removido antes de sumir, reinicia o tempo
  clearTimeout(toastTimer)
  toastTimer = setTimeout(hideToast, 3000)
}

function hideToast() {
  toast.classList.remove("show")
}

toastClose.onclick = hideToast
