{
  // --- Dibujos en píxeles: cada letra es un color, el punto es transparente ---
  const colores = { k: '#2b2350', w: '#ffffff', p: '#ff9cc2', r: '#e0457f', c: '#b97a4b', f: '#f6e2c4', y: '#ffd84f', b: '#7fbdf2', g: '#d9d2e6', m: '#5be0a6' };
  const dibujos = {
    coche: [
      '......kkkkkkkk......',
      '.....krrrrrrrrk.....',
      '....krkkkkkkkkrk....',
      '...krkwbbkkwbbkrk...',
      '...krkbbbkkbbbkrk...',
      '.kkkrkkkkkkkkkkrkkk.',
      'kpppppppppppppppppyk',
      'kpwppppppkkppppppyyk',
      'krpppppppppppppppprk',
      'krrkkkkrrrrrrkkkkrrk',
      'kkkggggkkkkkkggggkkk',
      '..kgwwgk....kgwwgk..',
      '..kgwwgk....kgwwgk..',
      '...kkkk......kkkk...'],
    cafe: [
      '....w...w.......',
      '...w...w........',
      '....w...w.......',
      '................',
      '.kkkkkkkkkkk....',
      'kffffrffrfffk...',
      'kfffrrrrrrffkkk.',
      'kccccrrrrccck.kk',
      'kwwwwwrrwwwgk..k',
      'kwwpwwwwwpwgk..k',
      'kwwwwwwwwwwgk.kk',
      'kwwwwkwwkwwgkkk.',
      'kwwwwwkkwwwgk...',
      '.kwwwwwwwwgk....',
      '..kkkkkkkkk.....',
      '.kgggggggggk....',
      '..kkkkkkkkk.....'],
    llave: [
      '....kkkkkk......',
      '...kwwwwwwk.....',
      '..kwkkkkkkwk....',
      '..kwk....kwk....',
      '..kwk....kwk....',
      '.kkkkkkkkkkkk...',
      '.kyyyyyyyyyyk...',
      '.kywyyyyyyyyk...',
      '.kyyykyykyyyk...',
      '.kyypyyyypyyk...',
      '.kyyyykkyyyyk...',
      '.kyyyyyyyyyyk...',
      '.kkkkkkkkkkkk...']
  };
  for (const hueco of document.querySelectorAll('[data-pixel]')) {
    const filas = dibujos[hueco.dataset.pixel];
    const ancho = Math.max(...filas.map(f => f.length));
    const puntos = filas.flatMap((fila, y) => [...fila].map((l, x) =>
      colores[l] ? `<path fill="${colores[l]}" d="M${x} ${y}h1v1h-1z"/>` : ''));
    hueco.innerHTML = `<svg viewBox="0 0 ${ancho} ${filas.length}" shape-rendering="crispEdges">${puntos.join('')}</svg>`;
  }

  // --- Reloj ---
  const reloj = document.getElementById('reloj');
  const hora = () => { reloj.textContent = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }); };
  hora();
  setInterval(hora, 10000);

  // --- Terminal: añade aquí tus propios comandos ---
  const salida = document.getElementById('salida');
  const entrada = document.getElementById('orden');
  const comandos = new Map(Object.entries({
    ayuda: 'whoami · ls · uptime · proyectos · contacto\nping cafe · cat cafe.txt · clear',
    whoami: 'alba · administradora de sistemas',
    ls: 'redes/  servidores/  soporte/  cafe.txt',
    uptime: 'SysAdmin en marcha desde junio de 2026.\nCarga media: 1 vanilla latte.',
    proyectos: 'carvex  plugin-glpi\nLos tienes más abajo, en «Proyectos».',
    contacto: 'linkedin  github\nTienes los enlaces al final de la página.',
    'ping cafe': '64 bytes desde cafe: tiempo=1 ms\n1 enviado, 1 recibido, 0% perdidos ♥',
    'cat cafe.txt': 'vanilla latte coffee plisss',
    'sudo rm -rf /': 'Buen intento. Aquí hay permisos bien puestos.'
  }));
  comandos.set('help', comandos.get('ayuda'));

  const linea = (texto, clase) => {
    const p = document.createElement('p');
    p.textContent = texto;
    if (clase) p.className = clase;
    salida.append(p);
  };
  const ejecutar = texto => {
    const orden = texto.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!orden) return;
    if (orden === 'clear') { salida.replaceChildren(); return; }
    linea(texto.trim(), 'orden');
    linea(comandos.get(orden) ?? `${orden}: no encuentro ese comando. Prueba con «ayuda».`);
    salida.scrollTop = salida.scrollHeight;
  };
  document.getElementById('terminal').addEventListener('submit', e => {
    e.preventDefault();
    ejecutar(entrada.value);
    entrada.value = '';
  });
  for (const b of document.querySelectorAll('[data-orden]')) b.addEventListener('click', () => ejecutar(b.dataset.orden));

}
