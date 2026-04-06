switch (user) {
    case user = null:
          window.location.replace('/index.html')
          break;
    default:
          security()

          function Get() {
                //Request Get Datatable
                axios.get(`${url}/Medical/Get`, {
                      responseType: 'json'
                })
                      .then(function (res) {
                            if (res.status == 200) {
                                  $(document).ready(function () {
                                        $('#table').DataTable({
                                              //Agregando datos recibidos a aray data
                                              data: res.data,

                                              //Columnas de las tablas
                                              columns: [
                                                { data: 'id', "visible": false },
                                                { data: 'note' },
                                                { data: 'identityCard' },
                                                { data: 'name' },
                                                { data: 'departament' },
                                                { data: 'days' },
                                                { data: 'initial' },
                                                { data: 'final' },
                                                { data: 'user' },
                                                { data: 'actualDate' },
                                                { data: 'observations' },

                                              ],
                                              aLengthMenu: [[-1], ["Todo"]],
                                              "order": [[0, "desc"]],

                                              //Cambiando el Lenguaje por defecto a Español
                                              language: {
                                                    "sProcessing": "Procesando...",
                                                    "sLengthMenu": "Mostrar _MENU_ registros",
                                                    "sZeroRecords": "No se encontraron resultados",
                                                    "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                    "sInfo": "_START_ al _END_ de _TOTAL_ registros",
                                                    "sInfoEmpty": "",
                                                    "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                                    "sInfoPostFix": "",
                                                    "sSearch": "Buscar:",
                                                    "sUrl": "",
                                                    "sInfoThousands": ",",
                                                    "sLoadingRecords": "Cargando...",
                                                    "oPaginate": {
                                                          "sFirst": "Primero",
                                                          "sLast": "Último",
                                                          "sNext": ">",
                                                          "sPrevious": "<"
                                                    },
                                                    "oAria": {
                                                          "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                                          "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                                    }

                                              }
                                        })
                                  });

                            }
                      })
                      .catch(function (error) {
                            if (error.response) {
                                  swal({
                                        title: "Error de Connection",
                                        text: "Contactarse con Mesa de Ayuda",
                                        icon: "error",
                                  });
                            }
                      });

          }

          function generate() {

            //Inicio Generar PDF
            var doc = new jsPDF('l', 'pt', 'letter');
            doc.setFont("Timonth-Roman");
            var htmlstring = '';
            var tempVarToCheckPageHeight = 0;
            var pageHeight = 0;
            pageHeight = doc.internal.pageSize.height;
            specialElementHandlers = {
                '#bypassme': function (element, renderer) {
                    return true
                }
            };
            margins = {
                top: 150,
                bottom: 60,
                left: 40,
                right: 40,
                width: 600
            };
            var y = 20;
            doc.setLineWidth(2);
            doc.text(310, y = y + 30, "Listado de Licencias Médica");

            //Generar Tabla por Html
            doc.autoTable({
                html: '#table',
                startY: 70,
                styles: { font: "Timonth-Roman" },
                theme: 'grid',
                /* columnStyles: {
                      0: {
                            cellWidth: 80,
                      },
                      1: {
                            cellWidth: 200,
                      },
                      2: {
                            cellWidth: 100,
                      },
                      3: {
                            cellWidth: 70,
                      },
                      4: {
                            cellWidth: 50,
                      },
                      5: {
                            cellWidth: 70,
                      },
                      6: {
                            cellWidth: 90,
                      },
                      7: {
                            cellWidth: 60,
                      },
                }, */
                styles: {
                    minCellHeight: 5
                }
            })
            doc.save(`Listado de Licencias.pdf`);
        }
          break;
}