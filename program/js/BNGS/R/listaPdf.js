
switch (user) {
      case user == null:
          window.location.replace('/index.html')
          break;
      default:
            security()
            
            // Función Tabla de Datos
            function listar() {
                  axios.get(url + '/Lugars', {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {

                                    $(document).ready(function () {
                                          var myTable = $('#table').DataTable({
                                                data: res.data,
                                                columns: [
                                                      { data: 'estado' },
                                                      { data: 'provincia' },
                                                      { data: 'municipio' },
                                                      { data: 'seccion' },
                                                      { data: 'barrio' },
                                                      { data: 'paraje' },
                                                      { data: 'sector' },
                                                      { data: 'tipoEdificacion' },
                                                      { data: 'mst2' },
                                                      { data: 'mst2Te' },
                                                      { data: 'tipoMensura' },
                                                      { data: 'valorMensura' },
                                                      { data: 'dc' },
                                                      { data: 'matricula' },
                                                      { data: 'area' },
                                                      { data: 'solar' },
                                                      { data: 'costoEstimado' },
                                                      { data: 'x' },
                                                      { data: 'y' },
                                                      { data: 'origenDerecho' },
                                                      { data: 'estatus' },
                                                      { data: 'numTitulo' },
                                                      { data: 'dateTitulo' },
                                                      { data: 'contrato' },
                                                      { data: 'areaSi' },
                                                      { data: 'ocupacion' },
                                                      { data: 'fechaInicio' },
                                                      { data: 'fechaConclusion' },
                                                      { data: 'usoRecomendado' },
                                                      { data: 'comentarios' },
                                                ],


                                                aLengthMenu: [[-1], ['Todo']],

                                                // Ordenar de Manera Ascedente
                                                order: [[1, 'desc']],

                                                //Cambia a español el API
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

                                          $('button.toggle-vis').on('click', function (e) {
                                                e.preventDefault();

                                                // Get the column API object
                                                var column = myTable.column($(this).attr('data-column'));

                                                // Toggle the visibility
                                                column.visible(!column.visible());
                                          });

                                    });
                              }

                        });

            }

            /* Generar PDF */
            function generate() {
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Times-Roman");
                  doc.setFontSize(12);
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
                        width: 700
                  };
                  var y = 20;
                  doc.setLineWidth(3);
                  doc.text(310, y = y + 30, "Listado de Expedientes ");
                  doc.setFont("Times-Roman");
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        styles: { font: "Times-Roman" },
                        theme: 'grid',
                        styles: {
                              minCellHeight: 10
                        }
                  })
                  doc.save('Listado de Expedientes.pdf');
            }
            break;
}