switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            // Seguridad
            security()

            //Aray months
            var months = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
            var Id;

            //Lista General
            function GetAll() {
                  axios.get(`${url}/Product/GetAllUnion`, {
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
                                                      defaultContent: "<div><button data-toggle=\"tooltip\" title=\"Editar Remate\"  data-placement=\"top\" id=\"auction\"  class=\"btn btn-success\">Editar Remate</button></div>"
                                                },
                                                { data: 'noLot' },
                                                { data: 'description' },
                                                {
                                                      data: 'initialV',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                {
                                                      data: 'finalV',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                {
                                                      data: 'percent1',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                {
                                                      data: 'percent2',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                { data: 'color' },
                                                { data: 'name' },
                                                { data: 'identityCard' },
                                                { data: 'phone' },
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

                                          if (action == 'auction') {
                                                axios.get(`${url}/Auction/GetAuction/${data.auctionID}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            if (res.data.estado == 'Cierre') {
                                                                  swal({
                                                                        title: 'Subasta Cerrada',
                                                                        text: 'No puede editar el Oferente de este Lote',
                                                                        icon: `warning`,

                                                                  })
                                                            } else {
                                                                  axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                                                                  })
                                                                        .then(function (res) {
                                                                              if (res.status == 200) {
                                                                                    switch (res.data) {
                                                                                          case 'SP1':
                                                                                                swal({
                                                                                                      title: `No posee permiso de Administrador`,
                                                                                                      text: 'Comuniquese con Mesa de Ayuda',
                                                                                                      icon: `warning`,
                                                                                                      buttons: false,
                                                                                                      timer: 3000
                                                                                                })
                                                                                                break;
                                                                                          default:
                                                                                                Id = data.offererID
                                                                                                document.getElementById('NameO').value = data.name
                                                                                                document.getElementById('IdentityCardO').value = data.identityCard
                                                                                                document.getElementById('NoO').value = data.auctionID
                                                                                                document.getElementById('NoLotO').value = data.noLot
                                                                                                document.getElementById('InitialVO').value = data.initialV
                                                                                                document.getElementById('FinalVO').value = data.finalV
                                                                                                document.getElementById('Percent1O').value = data.percent1
                                                                                                document.getElementById('Percent2O').value = data.percent2
                                                                                                document.getElementById('Description').value = data.description
                                                                                                document.getElementById('TicketO').value = data.ticket
                                                                                                $("#edition").modal();
                                                                                                break;
                                                                                    }
                                                                              }
                                                                        })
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

            //Buscar Lote
            function search() {
                  var No = document.getElementById('No').value
                  var NoLot = + document.getElementById('NoLot').value

                  switch (No, NoLot, true) {
                        case No == '':
                              swal({
                                    title: `No. Subasta vacío`,
                                    text: `Debe ingresar el No. de Subasta para continuar`,
                                    icon: `warning`
                              })
                              break;
                        case No == '' && NoLot == 0:
                              swal({
                                    title: `Campos Vacíos`,
                                    text: `Debe ingresar valores a los campos`,
                                    icon: `warning`
                              })
                              break;
                        case No != '' && NoLot == 0:
                              refreshTable('table', `${url}/Product/GetPOId/${No}`)
                              break;
                        default:
                              refreshTable('table', `${url}/Product/GetPLL/${NoLot}/${No}`)
                              break;
                  }
            }

            //Editar Datos
            function auctionEdition() {

                  //Espere unos segundos
                  waiting()

                  switch (true) {
                        case document.getElementById('TicketO').value == '' || document.getElementById('InitialVO').value == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos, Ticket, Valor Rematado",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(`${url}/Product/GetId/${document.getElementById('NoLotO').value}/${document.getElementById('NoO').value}`, {
                              })
                                    .then(function (res) {
                                          axios.put(`${url}/Product/Put/${res.data.id}`, {
                                                ID: res.data.id,
                                                Description: res.data.description,
                                                Color: res.data.color,
                                                Time: res.data.time,
                                                Chassis: res.data.chassis,
                                                Origin: res.data.origin,
                                                Ubication: res.data.ubication,
                                                Condition: res.data.condition,
                                                Note: res.data.note,
                                                NoLot: res.data.noLot,
                                                InitialV: res.data.initialV,
                                                FinalV: +document.getElementById('FinalVO').value,
                                                Percent1: +document.getElementById('Percent1O').value,
                                                Percent2: +document.getElementById('Percent2O').value,
                                                Type: res.data.type,
                                                RoutePhoto1: res.data.routePhoto1,
                                                RoutePhoto2: res.data.routePhoto2,
                                                RoutePhoto3: res.data.routePhoto3,
                                                RoutePhoto4: res.data.routePhoto4,
                                                RoutePhoto5: res.data.routePhoto5,
                                                AuctionID: res.data.auctionID,
                                                ClassificationID: res.data.classificationID,
                                                OffererID: +Id
                                          }).then(function (response) {
                                                $("#edition").modal('hide');
                                                swal({
                                                      title: 'Lote Rematado Correctamente',
                                                      text: 'Lote Rematado Correctamente',
                                                      icon: `success`,
                                                      buttons: false,
                                                      timer: 3000
                                                })
                                                Id = 0
                                                refreshTable('table', `${url}/Product/GetAllUnion`)
                                          }).catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "Error de Connection",
                                                            text: "Contactarse con Mesa de Ayuda",
                                                            icon: "error",
                                                      });
                                                }
                                          });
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

            // Espere unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            //Enter
            document.getElementById('NoLot').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        search()
                  }
            });

            document.getElementById('FinalVO').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        auctionEdition()
                  }
            });

            document.getElementById('TicketO').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        auctionEdition()
                  }
            });

            document.getElementById('FinalVO').addEventListener("keyup", function (event) {
                  var valor = document.getElementById('FinalVO').value * 0.05
                  document.getElementById('Percent1O').value = valor
                  document.getElementById('Percent2O').value = valor
            });

            document.getElementById('TicketO').addEventListener("keyup", function (event) {
                  axios.get(`${url}/Offerer/GetATicket/${document.getElementById('TicketO').value}/${document.getElementById('NoO').value}`, {
                  })
                        .then(function (res) {
                              if (res.data != '') {
                                    document.getElementById('NameO').value = res.data[0].name
                                    document.getElementById('IdentityCardO').value = res.data[0].identityCard
                                    Id = res.data[0].id
                              } else {
                                    document.getElementById('NameO').value = 'Ticket No Encontrado'
                                    document.getElementById('IdentityCardO').value = 'Ticket No Encontrado'
                              }
                        })
            });

            break;
}