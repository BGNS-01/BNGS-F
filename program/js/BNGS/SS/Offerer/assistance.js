switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            //Seguridad
            Auction()
            security()

            //Listado de Oferentes
            function GetAll() {
                  //Request Get Datatable
                  axios.get(`${url}/Offerer/GetOfe/${document.getElementById('No').value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $(document).ready(function () {
                                          var table = $('#table').DataTable({
                                                //Agregando datos recibidos a aray data
                                                data: res.data,

                                                //Columnas de las tablas
                                                columns: [
                                                      { data: 'auctionID' },
                                                      { data: 'ticket' },
                                                      { data: 'identityCard' },
                                                      { data: 'name' },
                                                      { data: 'email' },
                                                      { data: 'phone' },
                                                      { data: 'assistance' },
                                                      { data: 'companion' },
                                                      { data: 'identityCompanion' },
                                                      { data: 'note' },

                                                ],

                                                "order": [[0, "asc"]],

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

                                          // Al hace click en la fila
                                          $('#table tbody').on('click', 'tr', function () {
                                                var data = table.row(this).data();

                                                if (data.assistance == "Presente") {
                                                      axios.put(`${url}/Offerer/Put/${data.id}`, {
                                                            ID: data.id,
                                                            IdentityCard: data.identityCard,
                                                            Name: data.name,
                                                            Email: data.email,
                                                            Phone: data.phone,
                                                            Note: data.note,
                                                            Assistance: 'Ausente',
                                                            Companion: data.Companion,
                                                            IdentityCompanion: data.identityCompanion,
                                                            Ticket: data.ticket,
                                                            AuctionID: data.auctionID
                                                      }).then(function (response) {
                                                            //Alerta 
                                                            swal({
                                                                  title: "Asistencia Guardada",
                                                                  text: `${data.name} está Ausente`,
                                                                  icon: "success",
                                                                  buttons: false,
                                                                  timer: 2000
                                                            });
                                                            refreshTable('table', `${url}/Offerer/GetOfe/${document.getElementById('No').value}`)

                                                      }).catch(function (error) {
                                                            if (error.response) {
                                                                  swal({
                                                                        title: "Error de Connection",
                                                                        text: "Contactarse con Mesa de Ayuda",
                                                                        icon: "error",
                                                                  });
                                                            }
                                                      });
                                                } else {
                                                      axios.put(`${url}/Offerer/Put/${data.id}`, {
                                                            ID: data.id,
                                                            IdentityCard: data.identityCard,
                                                            Name: data.name,
                                                            Email: data.email,
                                                            Phone: data.phone,
                                                            Note: data.note,
                                                            Assistance: 'Presente',
                                                            Companion: data.Companion,
                                                            IdentityCompanion: data.identityCompanion,
                                                            Ticket: data.ticket,
                                                            AuctionID: data.auctionID
                                                      }).then(function (response) {
                                                            //Alerta 
                                                            swal({
                                                                  title: "Asistencia Guardada",
                                                                  text: `${data.name} está Presente`,
                                                                  icon: "success",
                                                                  buttons: false,
                                                                  timer: 2000
                                                            });

                                                            refreshTable('table', `${url}/Offerer/GetOfe/${document.getElementById('No').value}`)
                                                      }).catch(function (error) {
                                                            if (error.response) {
                                                                  swal({
                                                                        title: "Error de Connection",
                                                                        text: "Contactarse con Mesa de Ayuda",
                                                                        icon: "error",
                                                                  });
                                                            }
                                                      });
                                                }
                                          });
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

            // Refrescar Table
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
            break;
}