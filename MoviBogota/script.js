// INICIALIZAR MAPA

const map = L.map('map').setView([4.7110, -74.0721], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

let controlRuta = null;

// FUNCIÓN PRINCIPAL

async function buscarRuta(){

  const origenTexto = document.getElementById('origen').value;
  const destinoTexto = document.getElementById('destino').value;

  if(!origenTexto || !destinoTexto){
    alert("Debes ingresar origen y destino");
    return;
  }

  // CONVERTIR DIRECCIONES A COORDENADAS

  const origen = await obtenerCoordenadas(origenTexto);
  const destino = await obtenerCoordenadas(destinoTexto);

  if(!origen || !destino){
    alert("No se encontraron las direcciones");
    return;
  }

  // ELIMINAR RUTA ANTERIOR

  if(controlRuta){
    map.removeControl(controlRuta);
  }

  // CREAR NUEVA RUTA

  controlRuta = L.Routing.control({
    waypoints: [
      L.latLng(origen.lat, origen.lon),
      L.latLng(destino.lat, destino.lon)
    ],
    routeWhileDragging: false
  }).addTo(map);

}

// FUNCIÓN PARA OBTENER COORDENADAS

async function obtenerCoordenadas(direccion){

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${direccion}`;

  try {

    const response = await fetch(url);
    const data = await response.json();

    if(data.length > 0){
      return {
        lat: data[0].lat,
        lon: data[0].lon
      };
    }

  } catch(error){
    console.log(error);
  }

  return null;
}
// CAMBIAR DE PÁGINA

function irPagina(pagina){
  window.location.href = pagina;
}