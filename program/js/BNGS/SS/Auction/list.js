switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            var Register;
            var Id = 0

            // Seguridad
            ListAuction()

            //Lista General
            function GetAll() {
                  axios.get(`${url}/Auction/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                {
                                                      data: null,
                                                      className: "center",
                                                      defaultContent: "<div><button data-toggle=\"tooltip\" title=\"Editar\"  data-placement=\"top\" id=\"buttonEdit\"  class=\"btn btn-primary\">Editar</button></div>"
                                                },
                                                { data: 'no' },
                                                { data: 'description' },
                                                {
                                                      data: 'registrationValue',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                { data: 'percentage' },
                                                { data: 'nameVendor' },
                                                { data: 'nameBarker' },
                                                { data: 'date' },
                                                { data: 'state' },
                                          ],
                                          "order": [[0, "desc"]],


                                          aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],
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
                                    // Al hacer click en uno de los botones
                                    $('#table tbody').on('click', 'button', function () {
                                          var action = this.id;
                                          var data = table.row($(this).parents('tr')).data();

                                          //Al Clickear el boton Detalles
                                          if (action == 'buttonEdit') {

                                                var elem = data.date.split('-')
                                                day = elem[2]
                                                month = elem[1]
                                                year = elem[0]

                                                document.getElementById('NoA').value = data.no
                                                document.getElementById('RegistrationValue').value = data.registrationValue
                                                document.getElementById('Description').value = data.description
                                                document.getElementById('NameVendor').value = data.nameVendor
                                                document.getElementById('NameBarker').value = data.nameBarker
                                                document.getElementById('Date').value = `${day}-${month}-${year}`
                                                document.getElementById('State').value = data.state
                                                document.getElementById('Percentage').value = data.percentage
                                                $('#State').selectpicker('refresh');

                                                Register = data.registerDate
                                                Id = data.id

                                                $("#edition").modal();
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

            //Guardar Edicion
            function edit() {

                  //Espere unos segundos
                  waiting()

                  var No = document.getElementById('NoA').value
                  var RegistrationValue = +document.getElementById('RegistrationValue').value
                  var Description = document.getElementById('Description').value
                  var Percentage = +document.getElementById('Percentage').value
                  var NameVendor = document.getElementById('NameVendor').value
                  var NameBarker = document.getElementById('NameBarker').value
                  var Date = document.getElementById('Date').value
                  var State = document.getElementById('State').value

                  var elem = Date.split('-')
                  day = elem[2]
                  month = elem[1]
                  year = elem[0]

                  switch (true) {
                        case No == '' || RegistrationValue == '' || RegistrationValue == 0 || Percentage == '' || Percentage == 0 || Date == '' || State == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos Vacíos",
                                    icon: "warning",
                              });
                              break;
                        default:

                              axios.put(`${url}/Auction/Put/${Id}`, {
                                    ID: +Id,
                                    Description: Description,
                                    No: No,
                                    Percentage: Percentage,
                                    NameVendor: NameVendor,
                                    NameBarker: NameBarker,
                                    Date: `${day}-${month}-${year}`,
                                    State: State,
                                    RegistrationValue: RegistrationValue,
                                    RegisterDate: Register,
                              }).then(function (response) {
                                    $("#edition").modal('hide');

                                    swal({
                                          title: 'Subasta editada',
                                          text: 'Ha Editado la Subasta Correctamente',
                                          icon: `success`,
                                          buttons: false,
                                          timer: 3000

                                    })
                                    refreshTable('table', `${url}/Auction/GetAll`)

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

            // Actualiza la Tabla 
            function refreshTable(tableId, urlData) {
                  axios.get(`${urlData}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var json = res.data
                              table = $(tableId).dataTable();
                              oSettings = table.fnSettings();

                              table.fnClearTable(this);

                              for (var i = 0; i < json.length; i++) {
                                    table.oApi._fnAddData(oSettings, json[i]);
                              }

                              oSettings.aiDisplay = oSettings.aiDisplayMaster.slice();
                              table.fnDraw();
                        });
            }


            //Buscar Subasta
            function search() {

                  var No = document.getElementById('No').value

                  switch (No, true) {
                        case No == '':
                              swal({
                                    title: `No. Subasta vacío`,
                                    text: `Debe ingresar el No. de Subasta para continuar`,
                                    icon: `warning`
                              })
                              break;
                        case No != '':
                              refreshTable('table', `${url}/Auction/GetAuction/${No}`)
                              break;
                  }
            }

            // Espere unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            //Enter Inputs
            document.getElementById('Description').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });

            document.getElementById('NoA').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });


            document.getElementById('RegistrationValue').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            document.getElementById('Percentage').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            document.getElementById('NameVendor').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            document.getElementById('NameBarker').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            document.getElementById('Date').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });
            break;
}