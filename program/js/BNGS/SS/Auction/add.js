switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            LastAuction()

            //Ultimo Valor Subasta
            function Last() {
                  axios.get(`${url}/Auction/GetLast`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    if (res.data.state == 'Apertura') {
                                          swal({
                                                title: `La Subasta ${res.data.no} no ha cerrado`,
                                                icon: `warning`,
                                                buttons: {
                                                      cancel: "Cancelar",
                                                      Ok: true

                                                },
                                          })
                                                .then((value) => {
                                                      switch (value) {
                                                            case "Ok":
                                                                  window.location.replace('AuctionList.html')
                                                                  break;
                                                            default:
                                                                  window.location.replace('AuctionList.html')
                                                                  break;
                                                      }

                                                });
                                    } else if (res.data.state == 'Cierre') {
                                          swal({
                                                title: `Ultima Subasta Agregada ${res.data.no}`,
                                                text: `Ultima Subasta Agregada ${res.data.no}`,
                                                icon: `warning`,
                                                buttons: false,
                                                timer: 5000
                                          })
                                    }
                              }
                        })
            }

            //create Subasta
            function create() {
                  
                  //Espere unos segundos
                  waiting

                  var No = document.getElementById('No').value
                  var RegistrationValue = + document.getElementById('RegistrationValue').value
                  var Description = document.getElementById('Description').value
                  var Percentage = +document.getElementById('Percentage').value
                  var NameVendor = document.getElementById('NameVendor').value
                  var NameBarker = document.getElementById('NameBarker').value
                  var DateG = document.getElementById('Date').value
                  var State = document.getElementById('State').value

                  switch (true) {
                        case No == '' || RegistrationValue == '' || RegistrationValue == 0 || Percentage == '' || Percentage == 0 || Description == '' || DateG == '' || State == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos Vacíos",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(`${url}/Auction/Exist/${No}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {

                                                swal({
                                                      title: "Subasta Existente",
                                                      text: "No. Subasta Existente ",
                                                      icon: "warning",
                                                });
                                          }
                                    })
                                    .catch(function (error) {
                                          axios.post(`${url}/Auction/Post`, {
                                                Description: Description,
                                                No: No,
                                                Percentage: Percentage,
                                                NameVendor: NameVendor,
                                                NameBarker: NameBarker,
                                                Date: DateG,
                                                State: State,
                                                RegistrationValue: RegistrationValue,
                                                RegisterDate: new Date(),
                                          }).then(function (response) {
                                                window.location.replace('AuctionList.html')
                                          }).catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "Error de Connection",
                                                            text: "Contactarse con Mesa de Ayuda",
                                                            icon: "error",
                                                      });
                                                }
                                          });
                                    });
                              break;
                  }
            }

            //Eliminar Datos
            function cancel() {
                  document.getElementById('No').value = ''
                  document.getElementById('RegistrationValue').value = ''
                  document.getElementById('Description').value = ''
                  document.getElementById('NameVendor').value = ''
                  document.getElementById('NameBarker').value = ''
                  document.getElementById('Date').value = ''
            }

            // Espere unos segundos 
            function waiting (){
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
                        create()
                  }
            });

            document.getElementById('No').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('RegistrationValue').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Percentage').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('NameVendor').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('NameBarker').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            document.getElementById('Date').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        create()
                  }
            });

            break;
}