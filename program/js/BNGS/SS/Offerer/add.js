switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            //Seguridad 
            AuctionOfferer()

            // Limpiar Campos
            function cancel() {
                  document.getElementById('IdentityCard').value = ''
                  document.getElementById('Name').value = ''
                  document.getElementById('Email').value = ''
                  document.getElementById('Phone').value = ''
                  document.getElementById('Note').value = ''
                  document.getElementById('Companion').value = ''
                  document.getElementById('IdentityCompanion').value = ''
            }

            //Guardar Oferente
            function saveData() {

                  //Espere unos segundos
                  waiting()

                  if (document.getElementById('IdentityCard').value == '' || document.getElementById('Name').value == '' || document.getElementById('Phone').value == '') {
                        swal({
                              title: 'Campos Vacíos',
                              text: 'Debe llenar los Campos Vacíos IdentityCard, Name y Apellidos',
                              icon: `warning`,

                        })
                  } else {
                        var ticket = + document.getElementById('Ticket').value
                        axios.get(`${url}/Offerer/GetName/${ticket}/${document.getElementById('No').value}`, {
                        })
                              .then(function (res) {
                                    if (res.status == 200) {
                                          swal({
                                                title: "No. de Ticket Existente",
                                                text: "El Sistema Aumentará automaticamente el No. de Ticket",
                                                icon: "error",
                                          });
                                    }
                              }).catch(function (error) {
                                    if (error.response) {
                                          axios.post(`${url}/Offerer/Post`, {
                                                IdentityCard: document.getElementById('IdentityCard').value,
                                                Name: document.getElementById('Name').value,
                                                Email: document.getElementById('Email').value,
                                                Phone: document.getElementById('Phone').value,
                                                Note: document.getElementById('Note').value,
                                                Assistance: 'Ausente',
                                                Companion: document.getElementById('Companion').value,
                                                IdentityCompanion: document.getElementById('IdentityCompanion').value,
                                                Ticket: ticket,
                                                AuctionID: document.getElementById('No').value
                                          }).then(function (response) {
                                                swal({
                                                      title: 'Participante Guardado',
                                                      text: 'Ha Guardado al Participante Correctamente',
                                                      icon: `success`,
                                                      buttons: false,
                                                      timer: 3000

                                                })
                                                last(document.getElementById('No').value)
                                                cancel()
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

                  }
            }

            // Confirmación Subasta C o A
            function save() {
                  AuctionOfferer()
                  var No = document.getElementById('No').value

                  switch (true) {
                        case document.getElementById('StateAuction').value == 'Cierre' && document.getElementById('AuctionReal').value == No:
                              swal({
                                    title: 'Subasta Cerrada',
                                    text: 'No se puede agregar los datos a esta Subasta',
                                    icon: `warning`,

                              })
                              break;
                        case document.getElementById('StateAuction').value == 'Apertura':
                              saveData()
                              break;
                        case document.getElementById('StateAuction').value == 'Cierre' || document.getElementById('StateAuction').value == 'Apertura' && document.getElementById('AuctionReal').value != No:
                              saveData()
                              break;
                  }
            }

            //Ultimo Oferente 
            function last(value) {
                  axios.get(`${url}/Offerer/GetLast/${value}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    document.getElementById('Ticket').value = res.data + 1
                              }
                        })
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

            //Escribir No
            document.getElementById('No').addEventListener("keyup", function (event) {
                  last(document.getElementById('No').value)
            });

            //Enter Inputs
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

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });
            break;
}