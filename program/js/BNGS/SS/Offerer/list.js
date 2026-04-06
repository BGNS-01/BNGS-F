switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            // Seguridad
            security()

            //Variable Global
            var Id = 0
            var Assistance = ''
            var AuctionID = ''

            //Lista General
            function GetAll() {
                  axios.get(`${url}/Offerer/GetAll`, {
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
                                          aLengthMenu: [[-1], ["Todo"]],
                                          "order": [[0, "desc"]],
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
                                                Id = data.id
                                                axios.get(`${url}/Auction/GetAuction/${data.auctionID}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            if (res.data.state == 'Cierre') {
                                                                  swal({
                                                                        title: 'Subasta Cerrada',
                                                                        text: 'No puede editar los datos de este Lote',
                                                                        icon: `warning`,

                                                                  })
                                                            } else {

                                                                  $("#edition").modal();
                                                                  document.getElementById('IdentityCard').value = data.identityCard
                                                                  document.getElementById('Ticket').value = data.ticket
                                                                  document.getElementById('Name').value = data.name
                                                                  document.getElementById('Email').value = data.email
                                                                  document.getElementById('Phone').value = data.phone
                                                                  document.getElementById('Note').value = data.note
                                                                  document.getElementById('Companion').value = data.companion
                                                                  document.getElementById('IdentityCompanion').value = data.identityCompanion
                                                                  Id = data.id
                                                                  Assistance = data.assistance
                                                                  AuctionID = data.auctionID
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

            //Guardar Datos
            function save() {

                  //Espere unos segundos
                  waiting()

                  axios.put(`${url}/Offerer/Put/${Id}`, {
                        ID: +Id,
                        IdentityCard: document.getElementById('IdentityCard').value,
                        Name: document.getElementById('Name').value,
                        Email: document.getElementById('Email').value,
                        Phone: document.getElementById('Phone').value,
                        Note: document.getElementById('Note').value,
                        Assistance: Assistance,
                        Companion: document.getElementById('Companion').value,
                        IdentityCompanion: document.getElementById('IdentityCompanion').value,
                        Ticket: +document.getElementById('Ticket').value,
                        AuctionID: AuctionID
                  }).then(function (response) {
                        swal({
                              title: 'Participante Editado',
                              text: 'Ha Editado al Participante Correctamente',
                              icon: `success`,
                              buttons: false,
                              timer: 3000

                        })
                        $("#edition").modal('hide');
                        refreshTable('table', `${url}/Offerer/GetAll`)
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

            //Buscar Datos 
            function search() {
                  var No = document.getElementById('No').value
                  var Ticket = + document.getElementById('TicketS').value

                  switch (No, Ticket, true) {
                        case No == '':
                              swal({
                                    title: `No. Subasta vacío`,
                                    text: `Debe ingresar el No. de Subasta para continuar`,
                                    icon: `warning`
                              })
                              break;
                        case No == '' && Ticket == 0:
                              swal({
                                    title: `Campos Vacíos`,
                                    text: `Debe ingresar valores a los campos`,
                                    icon: `warning`
                              })
                              break;
                        case No != '' && Ticket == 0:
                              refreshTable('table', `${url}/Offerer/GetAuction/${No}`)
                              break;
                        default:
                              refreshTable('table', `${url}/Offerer/GetATicket/${Ticket}/${No}`)
                              break;
                  }


            }

            function pdf() {
                  $(".Accion").toggle();
                  $('td:nth-child(1)').toggle();
                  //Inicio Generar PDF
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Times-Roman");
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
                  doc.setFontType('bold')
                  doc.text(310, y = y + 30, "Listado de Oferentes ");
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        theme: 'grid',
                        columnStyles: {
                              0: { overflow: "hidden" }
                        },
                  })
                  doc.autoPrint({ html: '#table' })
                  doc.save('Listado de Oferentes.pdf');
                  $(".Accion").toggle();
                  $('td:nth-child(1)').toggle();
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

            //Enter Inputs
            document.getElementById('TicketS').addEventListener("keyup", function (event) {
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

            document.getElementById('IdentityCard').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Name').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Email').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Phone').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Note').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Companion').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Ticket').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('IdentityCompanion').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });
            break;
}