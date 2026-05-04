(function crearParticulas() {
  var contenedor = document.getElementById('particulas');
  if (!contenedor) {
    console.log('Error: No se encontró particulas');
    return;
  }
  console.log('Creando partículas...');
  for (var i = 0; i < 70; i++) {
    var p = document.createElement('div');
    p.className = 'particula';
    var size = Math.random() * 5 + 2;
    var left = Math.random() * 100;
    var duracion = Math.random() * 10 + 5;
    var retraso = Math.random() * 15;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = left + '%';
    p.style.animationDuration = duracion + 's';
    p.style.animationDelay = retraso + 's';
    contenedor.appendChild(p);
  }
  console.log('Se crearon ' + i + ' partículas');
})();

(function efectoScroll() {
  const cabecera = document.getElementById('cabecera');
  if (!cabecera) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      cabecera.classList.add('desplazada');
    } else {
      cabecera.classList.remove('desplazada');
    }
  });
})();

(function menuHamburguesa() {
  const btn = document.getElementById('hamburguesa');
  const menu = document.getElementById('menuMovil');
  if (!btn || !menu) return;
  btn.addEventListener('click', function() {
    btn.classList.toggle('abierta');
    menu.classList.toggle('abierto');
  });
  const enlaces = menu.querySelectorAll('a');
  for (let i = 0; i < enlaces.length; i++) {
    enlaces[i].addEventListener('click', function() {
      btn.classList.remove('abierta');
      menu.classList.remove('abierto');
    });
  }
})();

(function formularioWhatsApp() {
  const formulario = document.getElementById('formularioContacto');
  const toast = document.getElementById('toast');
  
  if (!formulario) {
    console.log('No se encontró el formulario');
    return;
  }
  
  console.log('Formulario encontrado, funcionando');
  
  formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Formulario enviado');
    
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const tratamiento = document.getElementById('tratamiento').value;
    
    if (!nombre || !telefono || !tratamiento) {
      if (toast) {
        toast.textContent = '⚠️ Completá todos los campos';
        toast.classList.add('mostrar');
        setTimeout(function() {
          toast.classList.remove('mostrar');
        }, 3000);
      }
      return;
    }
    
    const numeroWhatsapp = '5491131587707';
    
    let mensajePersonalizado = '';
    switch(tratamiento) {
      case 'Exosomas + Dermapen':
        mensajePersonalizado = 'Me interesa EXOSOMAS + DERMAPEN para rejuvenecimiento facial.';
        break;
      case 'HIFU 24D':
        mensajePersonalizado = 'Me interesa HIFU 24D para lifting sin cirugía.';
        break;
      case 'Máscara LED':
        mensajePersonalizado = 'Me interesa MÁSCARA LED para tratamiento facial.';
        break;
      case 'Crio Radiofrecuencia':
        mensajePersonalizado = 'Me interesa CRIO RADIOFRECUENCIA para reafirmar la piel.';
        break;
      case 'Vela Slim':
        mensajePersonalizado = 'Me interesa VELA SLIM para reducir celulitis.';
        break;
      case 'Lipoláser':
        mensajePersonalizado = 'Me interesa LIPOLÁSER para reducir grasa localizada.';
        break;
      case 'Depilación Láser':
        mensajePersonalizado = 'Me interesa DEPILACIÓN LÁSER para piel suave.';
        break;
      case 'Promo HIFU + Liposonic':
        mensajePersonalizado = 'Me interesa la PROMO HIFU 22D MAX + LIPOSONIC.';
        break;
      default:
        mensajePersonalizado = 'Quiero recibir más información.';
    }
    
    const mensaje = '¡Hola! Soy ' + nombre + '. %0A%0A' + mensajePersonalizado;
    const url = 'https://wa.me/' + numeroWhatsapp + '?text=' + mensaje;
    
    console.log('Enviando a WhatsApp:', url);
    
    if (toast) {
      toast.textContent = '✨ Redirigiendo a WhatsApp... ✨';
      toast.classList.add('mostrar');
      setTimeout(function() {
        toast.classList.remove('mostrar');
      }, 2000);
    }
    
    formulario.reset();
    
    setTimeout(function() {
      window.open(url, '_blank');
    }, 800);
  });
})();