switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            //Id para Edición Código
            var Id = 0;

            /* Listado de Informonth */
            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/IInstitutions/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {

                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,


                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'name' },
                                                { data: 'rnc' },
                                                { data: 'user' },
                                                { data: 'date_system' },

                                          ],

                                          aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],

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
                                          },
                                    })

                                    // Al hace click en la fila
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();

                                          //Agregando valores a Inputs.
                                          document.getElementById("Name").value = data.name
                                          document.getElementById("RNC").value = data.rnc
                                          Id = data.id

                                          //Mensaje Emergente de Datos Seleccionados
                                          swal({
                                                title: `El Instituto ${data.name} seleccionado`,
                                                icon: `success`,
                                                buttons: false,
                                                timer: 2000

                                          })

                                          //Inicio de la Pagina
                                          window.scrollTo(0, 0)

                                          //Cambiar Botón Guardar por Editar
                                          document.getElementById("add").innerText = 'Editar'
                                    });

                              }
                        })
                        .catch(function (error) {

                              //En caso de Error
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

            /* Generar PDF */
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
                  doc.text(310, y = y + 30, "Listado de Instituciones ");

                  //Generar Tabla por Html
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        styles: { font: "Timonth-Roman" },
                        theme: 'grid',
                        styles: {
                              minCellHeight: 5
                        }
                  })
                  window.open(doc.output('bloburl'))
            }

            function clean() {
                  document.getElementById("RNC").value = ''
                  document.getElementById("Name").value = ''
                  Id = 0
                  document.getElementById("add").innerText = 'Guardar'
            }

            function create() {

                  //Espere unos segundos
                  waiting()

                  //Valores de los Inputs
                  var RNC = document.getElementById("RNC").value;
                  var Name = document.getElementById("Name").value;

                  if (RNC == '' || Name == '') {
                        //Alerta de Guardar
                        swal({
                              title: "Campos Vacios",
                              icon: "warning",
                        });

                  } else {
                        /* Crear Usuario */
                        switch (Id, true) {
                              case Id == null || Id == 0:
                                    axios.get(`${url}/IInstitutions/ExistRNC/${RNC}`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                /* Crear Usuario */
                                                axios.post(`${url}/IInstitutions/Post`, {
                                                      Name: Name,
                                                      RNC: RNC,
                                                }).then(function (response) {

                                                      //Refrescar Tabla
                                                      refreshTable('table', `${url}/IInstitutions/GetAll`)

                                                      //Alerta de Guardar
                                                      swal({
                                                            title: "Institución Guardada",
                                                            icon: "success",
                                                            buttons: false,
                                                            timer: 2000
                                                      });

                                                      //Function clean
                                                      clean()
                                                }).catch(function (error) {
                                                      if (error.response) {
                                                            swal({
                                                                  title: "Error de Connection",
                                                                  text: "Contactarse con Mesa de Ayuda",
                                                                  icon: "error",
                                                            });
                                                      }
                                                });
                                                clean()
                                          }).catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "RNC Existente",
                                                            icon: "warning",
                                                      });
                                                }
                                          });
                                    break;

                              /* Editar Registro */
                              case Id != null || Id != 0:

                                    axios.put(`${url}/IInstitutions/Put/${Id}`, {
                                          ID: Id,
                                          Name: Name,
                                          RNC: RNC,
                                    }).then(function (response) {

                                          //Refrescar Tabla
                                          refreshTable('table', `${url}/IInstitutions/GetAll`)

                                          //Alerta de Guardado
                                          swal({
                                                title: "Institución Editada",
                                                icon: "success",
                                                buttons: false,
                                                timer: 2000
                                          });

                                          //Function clean
                                          clean()
                                    }).catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Error de Connection",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                });
                                          }
                                    });
                                    break;

                        }
                  }
            }

            setInterval(() => {
                  var rows = document.getElementById("tbody").rows.length
                  if (rows == 0) {
                        Get()
                  }
            }, 1000);
            break;
}