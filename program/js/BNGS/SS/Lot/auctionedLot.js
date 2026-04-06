switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            // Seguridad
            AuctionLot()

            //Aray months
            var months = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
            var Id = 0
            var AuctionD = 0

            //Lista General
            function GetAll(id) {
                  axios.get(`${url}/Product/${id}`, {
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
                                                      defaultContent: "<div><button data-toggle=\"tooltip\" title=\"Factura\"  data-placement=\"top\" id=\"facture\"  class=\"btn btn-success\">Factura</button><button data-toggle=\"tooltip\" title=\"Vendutero\"  data-placement=\"top\" id=\"vendorV\"  class=\"btn btn-primary\">Vendutero</button><button data-toggle=\"tooltip\" title=\"Oferente\"  data-placement=\"top\" id=\"offerer\"  class=\"btn btn-warning\">Oferente </button></div>"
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

                                          if (action == 'facture') {
                                                $("#pdf").modal();
                                                document.getElementById('Rematista').innerHTML = data.name

                                                var today = new Date();
                                                var dd = String(today.getDate()).padStart(2, '0');
                                                var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
                                                var yyyy = today.getFullYear();
                                                document.getElementById('fecha').innerHTML = dd + '/' + mm + '/' + yyyy;

                                                var tablaLl = "";
                                                tablaLl += "<tbody><tr><td>" + data.noLot +
                                                      "</td><td>" + data.ticket +
                                                      "</td><td>" + data.description +
                                                      "</td><td>" + data.chassis +
                                                      "</td><td>" + data.color +
                                                      "</td><td>" + data.name + "</td></tr></tbody>";
                                                document.getElementById('tablaTicket').innerHTML = tablaLl
                                                total = parseInt(data.percent1) + parseInt(data.percent2)
                                                var valorF = Intl.NumberFormat().format(data.finalV)
                                                var percent1 = Intl.NumberFormat().format(data.percent1)
                                                var percent2 = Intl.NumberFormat().format(data.percent2)
                                                total = Intl.NumberFormat().format(total)

                                                document.getElementById('ValorRematado').innerHTML = valorF + '.00'
                                                document.getElementById('VerduteroPublico').innerHTML = percent1 + '.00'
                                                document.getElementById('ImpuestoInternos').innerHTML = percent2 + '.00'
                                                document.getElementById('NombreSubasta').innerHTML = 'Subasta ' + data.auctionID
                                                document.getElementById('Total').innerHTML = total + '.00'
                                          }
                                          else if (action == 'vendorV') {
                                                axios.get(`${url}/Classification/GetName/${data.classificationID}`, {
                                                })
                                                      .then(function (res) {
                                                            var classificationID = res.data
                                                            axios.get(`${url}/Auction/GetAuction/${data.auctionID}`, {
                                                                  responseType: 'json'
                                                            })
                                                                  .then(function (res) {

                                                                        date = res.data[0].date
                                                                        var elem = date.split('-')
                                                                        day = elem[0]
                                                                        month = elem[1]
                                                                        year = elem[2]
                                                                        month = months[month - 1]

                                                                        date = `${day} DE ${month} ${year}`

                                                                        axios.get(`${url}/Product/GetPL/${data.noLot}/${data.auctionID}`, {
                                                                              responseType: 'json'
                                                                        })
                                                                              .then(function (res) {

                                                                                    var total = res.data.percent1 + res.data.percent2
                                                                                    total = `${Intl.NumberFormat().format(total)}`
                                                                                    debugger
                                                                                    if (res.data.type == 'LOTE') {
                                                                                          document.getElementById('TotalPdf').innerHTML = total
                                                                                          document.getElementById('FinalPdf').innerHTML = Intl.NumberFormat().format(res.data.finalV)
                                                                                          document.getElementById('FinalPdf2').innerHTML = Intl.NumberFormat().format(res.data.finalV)
                                                                                          var valorrandom = res.data.description.replaceAll(',', '').slice(-17)
                                                                                          document.getElementById('DescriptionPDF').innerHTML = res.data.description.replaceAll(',', '<br>')
                                                                                          document.getElementById('LocatedPDF').innerHTML = 'UBICADO ' + res.data.ubication.toUpperCase()

                                                                                          //Generador de PDF
                                                                                          var doc = new jsPDF("p", "mm", "a4");

                                                                                          //Encabezado 
                                                                                          doc.setFont("Times-Roman");
                                                                                          doc.setFontSize(12.5);
                                                                                          doc.setFontType('normal')
                                                                                          doc.text(150, 60, 'NUM. PART. ' + res.data.ticket)
                                                                                          doc.text(20, 65, 'VENTA PÚBLICA SUBASTA DE FECHA: ')
                                                                                          doc.text(20, 75, 'REMATISTA: ')
                                                                                          doc.text(20, 85, 'NÙMERO DE LOTE:')
                                                                                          doc.text(20, 95, 'CONDICIÓN DEL LOTE:')
                                                                                          doc.setFontType('bold')
                                                                                          doc.text(103, 65, date)
                                                                                          doc.text(53, 75, res.data.name)
                                                                                          doc.text(65, 85, res.data.noLot)
                                                                                          doc.text(74, 95, `${classificationID}`)
                                                                                          doc.autoTable({
                                                                                                html: '#fullTable',
                                                                                                startY: 100,
                                                                                                margin: { left: 20 },
                                                                                                theme: 'plain',
                                                                                                fontSize: 12,
                                                                                                styles: {
                                                                                                      minCellHeight: 30,
                                                                                                      font: 'Times-Roman',
                                                                                                      lineWidth: 0.5,
                                                                                                      fillColor: '#FFFFFF',
                                                                                                },
                                                                                                headStyles: {
                                                                                                      minCellHeight: 5,
                                                                                                      halign: 'center',
                                                                                                      lineWidth: 0.5
                                                                                                },
                                                                                                columnStyles: {
                                                                                                      0: {
                                                                                                            cellWidth: 100,
                                                                                                            halign: 'center'
                                                                                                      },
                                                                                                      1: {
                                                                                                            cellWidth: 30,
                                                                                                            fontStyle: 'bold',
                                                                                                            halign: 'center'
                                                                                                      },
                                                                                                      2: {
                                                                                                            cellWidth: 40,
                                                                                                            halign: 'center'
                                                                                                      }
                                                                                                },
                                                                                          })
                                                                                          doc.setFontSize(6);
                                                                                          doc.setFontType('normal')
                                                                                          doc.text(20, 233, 'Original Interesado')
                                                                                          doc.text(20, 236, 'Copia Recibidor')

                                                                                          doc.setFontSize(11);
                                                                                          doc.setFontType('bold')
                                                                                          doc.text(153, 250, 'Vendutero Público')
                                                                                          doc.setDrawColor(255, 0, 0);
                                                                                          doc.line(150, 245, 190, 245);
                                                                                          doc.autoPrint()
                                                                                          doc.output('dataurlnewwindow');
                                                                                          doc.save('Factura VP Lote No.' + res.data.noLot + '.pdf');

                                                                                    }
                                                                                    else {
                                                                                          debugger
                                                                                          document.getElementById('TotalPdf').innerHTML = total
                                                                                          document.getElementById('FinalPdf').innerHTML = Intl.NumberFormat().format(res.data.finalV)
                                                                                          document.getElementById('FinalPdf2').innerHTML = Intl.NumberFormat().format(res.data.finalV)
                                                                                          var Description = `${res.data.description}, CHASIS: ${res.data.chassis}, COLOR: ${res.data.color}, CONDICIÓN: ${res.data.condition} `
                                                                                          document.getElementById('DescriptionPDF').innerHTML = Description.replaceAll(',', '<br>')
                                                                                          document.getElementById('LocatedPDF').innerHTML = 'UBICADO ' + res.data.ubication.toUpperCase()


                                                                                          //Generador de PDF
                                                                                          var doc = new jsPDF("p", "mm", "a4");

                                                                                          //Encabezado 
                                                                                          doc.setFont("Times-Roman");
                                                                                          doc.setFontSize(12.5);
                                                                                          doc.setFontType('normal')
                                                                                          doc.text(150, 60, 'NUM. PART. ' + res.data.ticket)
                                                                                          doc.text(20, 65, 'VENTA PÚBLICA SUBASTA DE FECHA: ')
                                                                                          doc.text(20, 75, 'REMATISTA: ')
                                                                                          doc.text(20, 85, 'NÙMERO DE CASO:')
                                                                                          doc.text(20, 95, 'CONDICIÓN DEL CASO:')
                                                                                          doc.setFontType('bold')
                                                                                          doc.text(103, 65, date)
                                                                                          doc.text(53, 75, res.data.name)
                                                                                          doc.text(65, 85, res.data.noLot)
                                                                                          doc.text(74, 95, `${classificationID}`)
                                                                                          doc.autoTable({
                                                                                                html: '#fullTable',
                                                                                                startY: 100,
                                                                                                margin: { left: 20 },
                                                                                                theme: 'plain',
                                                                                                fontSize: 12,
                                                                                                styles: {
                                                                                                      minCellHeight: 30,
                                                                                                      font: 'Times-Roman',
                                                                                                      lineWidth: 0.5,
                                                                                                      fillColor: '#FFFFFF',
                                                                                                },
                                                                                                headStyles: {
                                                                                                      minCellHeight: 5,
                                                                                                      halign: 'center',
                                                                                                      lineWidth: 0.5
                                                                                                },
                                                                                                columnStyles: {
                                                                                                      0: {
                                                                                                            cellWidth: 100,
                                                                                                            halign: 'center'
                                                                                                      },
                                                                                                      1: {
                                                                                                            cellWidth: 30,
                                                                                                            fontStyle: 'bold',
                                                                                                            halign: 'center'
                                                                                                      },
                                                                                                      2: {
                                                                                                            cellWidth: 40,
                                                                                                            halign: 'center'
                                                                                                      }
                                                                                                },
                                                                                          })
                                                                                          doc.setFontSize(6);
                                                                                          doc.setFontType('normal')
                                                                                          doc.text(20, 233, 'Original Interesado')
                                                                                          doc.text(20, 236, 'Copia Recibidor')

                                                                                          doc.setFontSize(11);
                                                                                          doc.setFontType('bold')
                                                                                          doc.text(153, 250, 'Vendutero Público')
                                                                                          doc.setDrawColor(255, 0, 0);
                                                                                          doc.line(150, 245, 190, 245);
                                                                                          doc.autoPrint()
                                                                                          doc.output('dataurlnewwindow');
                                                                                          doc.save('Factura VP Caso No.' + res.data.noLot + '.pdf');


                                                                                          swal({
                                                                                                title: "Lote Rematado",
                                                                                                text: "Lote Rematado Correctamente",
                                                                                                icon: "success",
                                                                                                buttons: false,
                                                                                                timer: 3000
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
                                          else if (action == 'offerer') {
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
                                                                  console.log(data.offererID)
                                                                  Id = data.offererID
                                                                  AuctionD = data.auctionID
                                                                  OffererEdition(data.ticket, data.noLot, AuctionD)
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
                              $('#table').empty();
                              $('#table').DataTable().destroy();
                              GetAll(`GetPOId/${No}`)
                              break;
                        default:
                              $('#table').empty();
                              $('#table').DataTable().destroy();
                              GetAll(`GetPLL/${NoLot}/${No}`)
                              break;
                  }
            }

            function printFacture() {
                  $("#pdf").modal('hide');
                  var originalContents = document.documentElement.innerHTML
                  document.getElementById('button').style.display = 'none'
                  var printContents = document.getElementById('imprimir').innerHTML;
                  document.body.innerHTML = printContents;
                  window.print();
                  location.reload();
            }

            //Datos en Inputs
            function editOfferer(Ticket, NoLot, AuctionD) {
                  debugger
                  $("#edition").modal();
                  document.getElementById('NoLotO').value = NoLot
                  document.getElementById('TicketO').value = Ticket
                  axios.get(`${url}/Product/GetPO/${Ticket}/${AuctionD}`, {
                  })
                        .then(function (res) {
                              document.getElementById('NameO').value = res.data[0].name
                              document.getElementById('IdentityCardO').value = res.data[0].identityCard
                              Id = res.data.offererID
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    document.getElementById('NameO').value = 'Ticket No Encontrado'
                                    document.getElementById('IdentityCardO').value = 'Ticket No Encontrado'
                              }
                        });
            }

            //edicion de oFerente 
            function edit() {

                  //Espere unos segundos
                  waiting()

                  if (document.getElementById('NameO').value == 'Ticket No Encontrado') {
                        swal({
                              title: "Campo Vacío",
                              text: "Debe llenar el Campo Ticket",
                              icon: "warning",
                        });
                  } else {
                        axios.get(`${url}/Product/GetId/${document.getElementById('NoLotO').value}/${AuctionD}`, {
                        })
                              .then(function (res) {
                                    console.log(Id)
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
                                          NoLot: document.getElementById('NoLotO').value,
                                          InitialV: res.data.initialV,
                                          FinalV: res.data.finalV,
                                          Percent1: res.data.percent1,
                                          Percent2: res.data.percent2,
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
                                          clean(`GetAllUnion`)
                                          $("#edition").modal('hide');
                                          swal({
                                                title: 'Oferente Editado',
                                                text: 'Ha Editado el Oferente Correctamente',
                                                icon: `success`,
                                                buttons: false,
                                                timer: 3000
                                          })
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
                                          document.getElementById('NameO').value = 'Ticket No Encontrado'
                                          document.getElementById('IdentityCardO').value = 'Ticket No Encontrado'
                                    }
                              });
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

            function clean(id) {
                  $('#table').empty();
                  $('#table').DataTable().destroy();
                  GetAll(`${id}`)
            }

            document.getElementById('TicketO').addEventListener("keyup", function (event) {
                  axios.get(`${url}/Offerer/GetATicket/${document.getElementById('TicketO').value}/${AuctionD}`, {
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

            setInterval(() => {
                  $('#table').empty();
                  $('#table').DataTable().destroy();
                  GetAll('GetAllUnion')
            }, 100000);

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

            document.getElementById('TicketO').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        edit()
                  }
            });

            break;
}