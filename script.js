// ======================================
// STORAGE
// ======================================

let coleccion =
JSON.parse(localStorage.getItem("coleccion"))
|| [];

let wishlist =
JSON.parse(localStorage.getItem("wishlist"))
|| [];

// ======================================
// UTILIDADES
// ======================================

function formato(num){

  return Number(num)
  .toLocaleString("ja-JP");

}

function limpiar(valor){

  return Number(
    valor.toString().replace(/,/g,"")
  ) || 0;

}

// ======================================
// MENU LINKS
// ======================================

function crearMenu(){

  const menus =
  document.querySelectorAll(".menu");

  menus.forEach(menu=>{

    menu.innerHTML = `

    <a href="index.html">
    📦 Colección
    </a>

    <a href="wishlist.html">
    🛍️ Wishlist
    </a>

    <a href="stats.html">
    📊 Stats
    </a>

    `;

  });

}

crearMenu();

// ======================================
// INDEX / COLECCIÓN
// ======================================

function agregarMerch(){

  if(!document.getElementById("anime"))
  return;

  const anime =
  document.getElementById("anime").value;

  const categoria =
  document.getElementById("categoria").value;

  const nombre =
  document.getElementById("nombre").value;

  const cantidad =
  Number(document.getElementById("cantidad").value);

  const precio =
  limpiar(document.getElementById("precio").value);

  const tienda =
  document.getElementById("tienda").value;

  const fecha =
  document.getElementById("fecha").value;

  if(
    !anime ||
    !nombre ||
    !cantidad
  ){
    alert("Completa campos 😭");
    return;
  }

  coleccion.push({

    anime,
    categoria,
    nombre,
    cantidad,
    precio,
    tienda,
    fecha

  });

  localStorage.setItem(
    "coleccion",
    JSON.stringify(coleccion)
  );

  limpiarFormulario();

  mostrarColeccion();

  actualizarTopStats();

}

function limpiarFormulario(){

  document.getElementById("anime").value = "";
  document.getElementById("nombre").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("tienda").value = "";
  document.getElementById("fecha").value = "";

}

// ======================================
// MOSTRAR COLECCIÓN
// ======================================

function mostrarColeccion(){

  const container =
  document.getElementById("coleccion");

  if(!container) return;

  const filtro =
  document.getElementById("filtroAnime")
  .value
  .toLowerCase();

  container.innerHTML = "";

  // AGRUPAR POR ANIME

  let agrupados = {};

  coleccion.forEach((item,index)=>{

    if(
      !item.anime
      .toLowerCase()
      .includes(filtro)
    ) return;

    if(!agrupados[item.anime]){

      agrupados[item.anime] = [];

    }

    agrupados[item.anime].push({
      ...item,
      realIndex:index
    });

  });

  // MOSTRAR CADA ANIME

  for(let anime in agrupados){

    const section =
    document.createElement("div");

    section.className = "item-card";

    let totalAnime = 0;

    let contenido = "";

    agrupados[anime].forEach(item=>{

      totalAnime += item.cantidad;

      contenido += `

      <div class="receipt">

      <h3>${item.nombre}</h3>

      <p class="categoria">
      ✨ ${item.categoria}
      </p>

      <p>
      🔢 Cantidad:
      ${item.cantidad}
      </p>

      <p class="precio">
      💰 ¥${formato(item.precio)}
      </p>

      <p>
      🏪 ${item.tienda || "Sin tienda"}
      </p>

      <p class="fecha">
      📅 ${item.fecha || "Sin fecha"}
      </p>

      <button
      class="delete-btn"
      onclick="eliminarItem(${item.realIndex})">

      🗑️ Eliminar

      </button>

      </div>

      `;

    });

    section.innerHTML = `

    <h2 class="anime">
    ${anime}
    </h2>

    <p>
    📦 Total merch:
    ${totalAnime}
    </p>

    ${contenido}

    `;

    container.appendChild(section);

  }

}

// ======================================
// ELIMINAR ITEM
// ======================================

function eliminarItem(index){

  coleccion.splice(index,1);

  localStorage.setItem(
    "coleccion",
    JSON.stringify(coleccion)
  );

  mostrarColeccion();

  actualizarTopStats();

  cargarStats();

}

// ======================================
// TOP STATS INDEX
// ======================================

function actualizarTopStats(){

  if(
    !document.getElementById("totalMerch")
  ) return;

  let totalMerch = 0;

  let totalGastado = 0;

  let animeCount = {};

  coleccion.forEach(item=>{

    totalMerch += item.cantidad;

    totalGastado +=
    item.precio * item.cantidad;

    if(!animeCount[item.anime]){

      animeCount[item.anime] = 0;

    }

    animeCount[item.anime] +=
    item.cantidad;

  });

  let dominante = "-";
  let max = 0;

  for(let anime in animeCount){

    if(animeCount[anime] > max){

      dominante = anime;
      max = animeCount[anime];

    }

  }

  document.getElementById("totalMerch")
  .innerText = totalMerch;

  document.getElementById("totalGastado")
  .innerText =
  "¥" + formato(totalGastado);

  document.getElementById("animeDominante")
  .innerText = dominante;

}

// ======================================
// WISHLIST
// ======================================

function agregarWishlist(){

  if(!document.getElementById("wishNombre"))
  return;

  const nombre =
  document.getElementById("wishNombre").value;

  const anime =
  document.getElementById("wishAnime").value;

  const precio =
  limpiar(document.getElementById("wishPrecio").value);

  const ahorrado =
  limpiar(document.getElementById("wishAhorrado").value);

  const prioridad =
  document.getElementById("wishPrioridad").value;

  const link =
  document.getElementById("wishLink").value;

  if(!nombre || !anime){

    alert("Completa campos 😭");
    return;

  }

  wishlist.push({

    nombre,
    anime,
    precio,
    ahorrado,
    prioridad,
    link

  });

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  mostrarWishlist();

}

function mostrarWishlist(){

  const container =
  document.getElementById("wishlistContainer");

  if(!container) return;

  container.innerHTML = "";

  wishlist.forEach((item,index)=>{

    const faltante =
    item.precio - item.ahorrado;

    const porcentaje =
    Math.min(
      (item.ahorrado/item.precio)*100,
      100
    );

    const div =
    document.createElement("div");

    div.className = "item-card";

    div.innerHTML = `

    <h2>${item.nombre}</h2>

    <div class="receipt">

    <p class="anime">
    📦 ${item.anime}
    </p>

    <p>
    ⭐ ${item.prioridad}
    </p>

    <p class="precio">
    💰 ¥${formato(item.precio)}
    </p>

    <p>
    💖 Ahorrado:
    ¥${formato(item.ahorrado)}
    </p>

    <p>
    ✨ Faltan:
    ¥${formato(faltante)}
    </p>

    ${
      item.link
      ?
      `<a href="${item.link}"
      target="_blank">
      🔗 Ver producto
      </a>`
      :
      ""
    }

    <div class="progress">

    <div class="bar"
    style="width:${porcentaje}%">

    </div>

    </div>

    </div>

    <button
    class="delete-btn"
    onclick="eliminarWishlist(${index})">

    🗑️ Eliminar

    </button>

    `;

    container.appendChild(div);

  });

}

function eliminarWishlist(index){

  wishlist.splice(index,1);

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  mostrarWishlist();

}

// ======================================
// STATS PAGE
// ======================================

function cargarStats(){

  if(
    !document.getElementById("statsTotalMerch")
  ) return;

  let totalMerch = 0;

  let totalGastado = 0;

  let animeCount = {};

  let categoriaCount = {};

  coleccion.forEach(item=>{

    totalMerch += item.cantidad;

    totalGastado +=
    item.precio * item.cantidad;

    if(!animeCount[item.anime]){

      animeCount[item.anime] = 0;

    }

    animeCount[item.anime] +=
    item.cantidad;

    if(!categoriaCount[item.categoria]){

      categoriaCount[item.categoria] = 0;

    }

    categoriaCount[item.categoria] +=
    item.cantidad;

  });

  let topAnime = "-";
  let maxAnime = 0;

  for(let anime in animeCount){

    if(animeCount[anime] > maxAnime){

      topAnime = anime;
      maxAnime = animeCount[anime];

    }

  }

  let topCategoria = "-";
  let maxCategoria = 0;

  for(let categoria in categoriaCount){

    if(
      categoriaCount[categoria]
      > maxCategoria
    ){

      topCategoria = categoria;
      maxCategoria =
      categoriaCount[categoria];

    }

  }

  let ultima = "-";

  if(coleccion.length > 0){

    ultima =
    coleccion[
      coleccion.length - 1
    ].nombre;

  }

  document.getElementById(
    "statsTotalMerch"
  ).innerText = totalMerch;

  document.getElementById(
    "statsTotalGastado"
  ).innerText =
  "¥" + formato(totalGastado);

  document.getElementById(
    "statsDominante"
  ).innerText = topAnime;

  document.getElementById(
    "statsCategoria"
  ).innerText = topCategoria;

  document.getElementById(
    "statsUltima"
  ).innerText = ultima;

}

// ======================================
// INICIAR
// ======================================

mostrarColeccion();

actualizarTopStats();

mostrarWishlist();

cargarStats();