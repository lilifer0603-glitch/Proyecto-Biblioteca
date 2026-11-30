$(document).ready(function () {
  fetch("libros.json")
    .then(respuesta => {
      if (!respuesta.ok) throw new Error("No se pudo cargar libros.json");
      return respuesta.json();
    })
    .then(datos => {
      $("#cantidadLibros").text(datos.length);
      $("#cantidadAutores").text(new Set(datos.map(libro => libro.autor)).size);
      $("#cantidadGeneros").text(new Set(datos.map(libro => libro.genero)).size);

      new DataTable("#tablaLibros", {
        data: datos,
        columns: [
          { data: "id" },
          { data: "titulo" },
          { data: "autor" },
          { data: "genero" },
          { data: "anio" },
          { data: "stock" }
        ],
        pageLength: 5,
        lengthMenu: [5, 10, 15],
        order: [[1, "asc"]],
        language: {
          search: "Buscar:",
          lengthMenu: "Mostrar _MENU_ registros",
          info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
          infoEmpty: "No hay registros disponibles",
          infoFiltered: "(filtrado de _MAX_ registros totales)",
          zeroRecords: "No se encontraron resultados",
          emptyTable: "No hay datos en la tabla",
          paginate: { first: "Primero", last: "Último", next: "Siguiente", previous: "Anterior" }
        }
      });
    })
    .catch(error => {
      console.error(error);
      $("#tablaLibros tbody").html('<tr><td colspan="6">No se pudieron cargar los datos. Ejecuta la página con Live Server y revisa libros.json.</td></tr>');
    });
});
