switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            function Get() {
                  axios.get(`${url}/Formularios/GetAllHistorial`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'nota' },
                                                { data: 'date' },
                                                { data: 'user' },
                                          ],
                                          aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
                                          fixedHeader: true,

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
                                    $('#table tbody').on('click', 'button', function () {
                                          var action = this.id;
                                          var data = table.row($(this).parents('tr')).data();

                                          //Boton Detalles
                                          if (action == 'pdf') {
                                                // Create a new jsPDF instance
                                                const doc = new jsPDF();

                                                // Set font for the entire document
                                                doc.setFont('times');

                                                // Add the static text for the headers
                                                doc.setFontSize(8);
                                                
                                                // ... Add all other static fields similarly

                                                // Add form fields with underlines
                                                const addFormField = (label, x, y, width) => {
                                                      doc.setFontSize(10);
                                                      doc.text(label, x, y);
                                                      doc.line(x, y + 2, x + width, y + 2); // this creates the underline
                                                };
                                                doc.text('VOL. No.', 10, 30)
                                                doc.text('FECHA:', 135, 30)

                                                doc.text('ASUNTO:', 10, 40)
                                                doc.text('ANEXO:', 10, 50)
                                                doc.text('OBSERVACIONES:', 10, 65)

                                                //addFormField('VOL. No.', 10, 25, 50);
                                                //addFormField('FECHA:', 160, 25, 40);
                                                // ... Continue for other fields

                                                // Function to draw a checkbox and its label
                                                const drawCheckbox = (x, y, label) => {
                                                      const checkboxSize = 3;
                                                      doc.rect(x, y - checkboxSize, checkboxSize, checkboxSize); // x, y, width, height
                                                      doc.text(label, x + 5, y); // Adding label next to checkbox
                                                };

                                                // Add checkboxes for the first column
                                                doc.setFontSize(8);
                                                drawCheckbox(10, 80, 'SUBDIRECCION GENERAL:');
                                                drawCheckbox(10, 85, 'DIRECCION ADMINISTRATIVA:');
                                                // ... Continue for all checkboxes in the column

                                                // Add checkboxes for the second column
                                                drawCheckbox(110, 80, 'DIRECCION DE OPERACIONES AZUCARERAS:');
                                                drawCheckbox(110, 85, 'DIRECCION DE CONSULTORIA JURIDICA:');
                                                // ... Continue for all checkboxes in the column

                                                // ... Continue this pattern for the rest of the form

                                                // Save the PDF
                                                doc.save('form.pdf');

                                          }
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

            setInterval(() => {
                  var rows = document.getElementById("tbody").rows.length
                  if (rows == 0) {
                        Get()
                  }
            }, 100);
            break;
}