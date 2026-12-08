/**
 * @file Código de la app Mis gastos.
 * Control de gastos con arrow functions y Array.map.
 * @author Cecilia Romero Granados
 */
  /**
   * Lista de gastos; cada uno tiene concepto y monto.
   */
  let gastos = [];

  /**
   * Busca un elemento de la página (arrow function).
   * @param {string} id Identificador del elemento.
   * @returns {HTMLElement} El elemento encontrado.
   */
  const $ = id => document.getElementById(id);

  /**
   * Da formato de pesos mexicanos (arrow function).
   * @param {number} n Cantidad numérica.
   * @returns {string} Texto con formato de moneda.
   */
  const pesos = n => n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

  /**
   * Evita que el texto se interprete como HTML (arrow function).
   * @param {string} texto Texto escrito por el usuario.
   * @returns {string} Texto seguro para mostrar.
   */
  const limpiar = texto => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /**
   * Actualiza el saldo, la barra y la lista de gastos.
   * @description Usa Array.map para convertir cada gasto en un bloque HTML.
   */
  const mostrar = () => {
    const presupuesto = Number($('presupuesto').value);

    // Suma de todos los gastos
    let total = 0;
    gastos.forEach(g => total += g.monto);

    // Dinero que queda (en rojo si te pasaste)
    const restante = presupuesto - total;
    $('restante').textContent = pesos(restante);
    $('restante').className = restante < 0 ? 'excedido' : '';

    // Barra del presupuesto usado (máximo 100%)
    const porcentaje = presupuesto > 0 ? Math.min(total / presupuesto * 100, 100) : (total > 0 ? 100 : 0);
    $('usado').style.width = porcentaje + '%';

    // MAP: transforma cada gasto del arreglo en un bloque HTML con su barra
    const filas = gastos.map((g, i) => `
      <div class="fila">
        <span>${limpiar(g.concepto)}: ${pesos(g.monto)}</span>
        <button type="button" onclick="borrar(${i})">Borrar</button>
      </div>
      <div class="pista"><div class="barra" style="width:${g.monto / total * 100}%"></div></div>
    `);

    // join une los bloques en un solo texto
    $('lista').innerHTML = filas.join('') || 'Aún no hay gastos. Agrega el primero.';
  };

  /**
   * Elimina un gasto y actualiza la pantalla (arrow function).
   * @param {number} i Posición del gasto en la lista.
   */
  const borrar = i => {
    gastos.splice(i, 1);
    mostrar();
  };

  // Al enviar el formulario se guarda el gasto
  $('formulario').addEventListener('submit', evento => {
    evento.preventDefault(); // evita que la página se recargue
    const concepto = $('concepto').value.trim();
    if (!concepto) return;   // no acepta solo espacios
    gastos.push({ concepto: concepto, monto: Number($('monto').value) });
    evento.target.reset();   // limpia los campos
    mostrar();
  });

  // Si cambia el presupuesto, se recalcula al momento
  $('presupuesto').addEventListener('input', mostrar);

  // Primera vez que se dibuja la página
  mostrar();
