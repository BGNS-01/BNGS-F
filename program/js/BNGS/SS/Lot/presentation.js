switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var months = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];

            presentation()

            function letterNumber() {
                  axios.get(`${url}/Product/GetValue/${document.getElementById('InitialValue').innerHTML}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    document.getElementById('letterNumber').innerHTML = `${res.data} PESOS DOMINICANOS`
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

            //Limpiar Ticket 
            function cancel() {
                  document.getElementById('Ticket').value = ''
                  document.getElementById('Offerer').value = ''
            }

            //Buscar Lote por Subasta
            function searchAuction() {
                  var No = document.getElementById('No').value
                  var NoLot = document.getElementById('NoLot').value

                  axios.get(`${url}/Product/GetPP/${NoLot}/${No}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    if (res.data.finalV == 0 || res.data.finalV == null) {
                                          axios.get(`${url}/Classification/GetName/${res.data.classificationID}`, {
                                          })
                                                .then(function (data) {
                                                      document.getElementById('Classification').innerHTML = `${data.data}`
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
                                          if (res.data.type == 'CASO') {
                                                document.getElementById('Lot').innerHTML = `Caso No.${NoLot}`
                                          }
                                          else {
                                                document.getElementById('Lot').innerHTML = `Lote No.${NoLot}`
                                          }
                                          document.getElementById('NoLotO').value = document.getElementById('NoLot').value
                                          document.getElementById('AuctionValue').value = res.data.initialV
                                          document.getElementById('InitialValue').innerHTML = `$${Intl.NumberFormat().format(res.data.initialV)}`
                                          document.getElementById('image1').src = res.data.routePhoto1
                                          document.getElementById('image2').src = res.data.routePhoto2
                                          document.getElementById('image3').src = res.data.routePhoto3
                                          document.getElementById('image4').src = res.data.routePhoto4
                                          document.getElementById('image5').src = res.data.routePhoto5
                                          letterNumber()
                                          document.getElementById('InitialValue').innerHTML = document.getElementById('InitialValue').innerHTML.replaceAll('.', ',')
                                          document.getElementById('Description').innerHTML = `${res.data.description.replaceAll(',', '<br>')}`

                                          if (res.data.routePhoto2 == null || res.data.routePhoto2 == "") {
                                                document.getElementById('image2').src = res.data.routePhoto1
                                          }
                                          if (res.data.routePhoto3 == null || res.data.routePhoto3 == "") {
                                                document.getElementById('image3').src = res.data.routePhoto1
                                          }
                                          if (res.data.routePhoto4 == null || res.data.routePhoto4 == "") {
                                                document.getElementById('image4').src = res.data.routePhoto1
                                          }
                                          if (res.data.routePhoto5 == null || res.data.routePhoto5 == "") {
                                                document.getElementById('image5').src = res.data.routePhoto2
                                          }

                                    }
                                    else {
                                          swal({
                                                title: "Lote Rematado",
                                                text: "Este lote ha sido Rematado",
                                                icon: "warning",
                                          });
                                    }
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "No. Lote no existe",
                                          text: "El número de Lote no existe",
                                          icon: "warning",
                                          buttons: false,
                                          timer: 3000
                                    });
                              }
                        });
            }

            // Confirmación Subasta C o A
            function search() {
                  var No = document.getElementById('No').value
                  axios.get(`${url}/Auction/GetAuction/${No}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.data.estado == 'Cierre') {
                                    swal({
                                          title: 'Subasta Cerrada',
                                          text: 'No se puede presentar los datos de esta Subasta',
                                          icon: `warning`,

                                    })
                              } else {
                                    searchAuction()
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

            //Guardar Ticket y Lote Rematado
            function save() {
                  if (document.getElementById('Ticket').value == 0 || document.getElementById('Ticket').value == '') {
                        swal({
                              title: "Campo Vacío",
                              text: "Debe llenar el Campo Ticket",
                              icon: "warning",
                        });
                  }
                  else {
                        axios.get(`${url}/Offerer/GetPresent/${document.getElementById('Ticket').value}/${document.getElementById('No').value}`, {
                        })
                              .then(function (res) {
                                    axios.get(`${url}/Offerer/GetId/${document.getElementById('Ticket').value}/${document.getElementById('No').value}`, {
                                    })
                                          .then(function (res) {
                                                var OffererID = res.data
                                                if (res.status == 200) {
                                                      axios.get(`${url}/Product/GetId/${document.getElementById('NoLot').value}/${document.getElementById('No').value}`, {
                                                            responseType: 'json'
                                                      })
                                                            .then(function (res) {
                                                                  var saleValue = +document.getElementById('InitialValue').value
                                                                  var Percen = saleValue * 0.05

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
                                                                        FinalV: saleValue,
                                                                        Percent1: Percen,
                                                                        Percent2: Percen,
                                                                        Type: res.data.type,
                                                                        RoutePhoto1: res.data.routePhoto1,
                                                                        RoutePhoto2: res.data.routePhoto2,
                                                                        RoutePhoto3: res.data.routePhoto3,
                                                                        RoutePhoto4: res.data.routePhoto4,
                                                                        RoutePhoto5: res.data.routePhoto5,
                                                                        AuctionID: res.data.auctionID,
                                                                        ClassificationID: res.data.classificationID,
                                                                        OffererID: OffererID
                                                                  }).then(function (data) {
                                                                        swal({
                                                                              title: "Lote Rematado",
                                                                              text: "Lote Rematado Correctamente",
                                                                              icon: "success",
                                                                              buttons: false,
                                                                              timer: 3000
                                                                        });
                                                                  }).catch(function (error) {
                                                                        if (error.response) {
                                                                              swal({
                                                                                    title: "Ticket no Existente",
                                                                                    text: "Este ticket no existe en el Sistema",
                                                                                    icon: "error",
                                                                                    buttons: false,
                                                                                    timer: 3000
                                                                              });
                                                                              document.getElementById('table').innerHTML = ''

                                                                        }
                                                                  })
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
                                                else {
                                                      swal({
                                                            title: "Ticket no Existente",
                                                            text: "Este ticket no existe en el Sistema",
                                                            icon: "error",
                                                            buttons: false,
                                                            timer: 3000
                                                      });
                                                }
                                          })
                                          .catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "Ticket no Existente",
                                                            text: "Este ticket no existe en el Sistema",
                                                            icon: "error",
                                                            buttons: false,
                                                            timer: 3000
                                                      });
                                                }
                                          });
                              })
                                    .catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: `${document.getElementById('Offerer').value} AUSENTE`,
                                                      text: 'Debe modificar su estado para realizar el CASO/LOTE',
                                                      icon: "warning",
                                                      buttons: false,
                                                      timer: 3000
                                                });
                                          }
                                    });
                  }
            }

            //Boton agregar 1000
            function addThousand() {
                  var InitialValue = document.getElementById('InitialValue').innerHTML
                  InitialValue = InitialValue.replaceAll(',', '');
                  InitialValue = InitialValue.replaceAll('.', '');
                  InitialValue = InitialValue.replaceAll('$', '');
                  var resultado = + InitialValue + 1000
                  document.getElementById('InitialValue').value = resultado
                  document.getElementById('InitialValue').innerHTML = `$${Intl.NumberFormat().format(resultado)}`
                  document.getElementById('InitialValue').innerHTML = document.getElementById('InitialValue').innerHTML.replaceAll('.', ',')
                  document.getElementById('AuctionValue').value = resultado
                  letterNumber()


            }

            //Monto Introducido
            function addAmount() {
                  var InitialValue = document.getElementById('InitialValue').innerHTML
                  InitialValue = InitialValue.replaceAll(',', '');
                  InitialValue = InitialValue.replaceAll('.', '');
                  InitialValue = InitialValue.replaceAll('$', '');

                  var Monto = + document.getElementById('Amount').value
                  var resultado = + InitialValue + Monto
                  document.getElementById('InitialValue').value = resultado
                  document.getElementById('InitialValue').innerHTML = `$${Intl.NumberFormat().format(resultado)}`
                  document.getElementById('InitialValue').innerHTML = document.getElementById('InitialValue').innerHTML.replaceAll('.', ',')
                  document.getElementById('AuctionValue').value = resultado
                  letterNumber()

            }

            //Monto Introducido
            function specificAmount() {

                  var Monto = document.getElementById('Specific').value
                  document.getElementById('InitialValue').innerHTML = `$${Intl.NumberFormat().format(Monto)}`
                  document.getElementById('InitialValue').value = Monto
                  document.getElementById('InitialValue').innerHTML = document.getElementById('InitialValue').innerHTML.replaceAll('.', ',')
                  document.getElementById('AuctionValue').value = Monto
                  letterNumber()

            }

            //Monto Introducido
            function decreaseThousand() {
                  var InitialValue = document.getElementById('InitialValue').innerHTML
                  InitialValue = InitialValue.replaceAll(',', '');
                  InitialValue = InitialValue.replaceAll('.', '');
                  InitialValue = InitialValue.replaceAll('$', '');
                  var resultado = + InitialValue - 1000
                  document.getElementById('InitialValue').value = resultado
                  document.getElementById('InitialValue').innerHTML = `$${Intl.NumberFormat().format(resultado)}`
                  document.getElementById('InitialValue').innerHTML = document.getElementById('InitialValue').innerHTML.replaceAll('.', ',')
                  document.getElementById('AuctionValue').value = resultado
                  letterNumber()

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

            /* Botones de Enter*/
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

            document.getElementById('Amount').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        addAmount()
                  }
            });

            document.getElementById('Specific').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        specificAmount()
                  }
            });

            document.getElementById('Ticket').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            //Escribir Ticket
            document.getElementById('Ticket').addEventListener("keyup", function (event) {
                  axios.get(`${url}/Offerer/GetName/${document.getElementById('Ticket').value}/${document.getElementById('No').value}`, {
                  })
                        .then(function (res) {
                              document.getElementById('Offerer').value = res.data
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    document.getElementById('Offerer').value = 'Ticket No Encontrado'
                              }
                        });
            });

            break;
}