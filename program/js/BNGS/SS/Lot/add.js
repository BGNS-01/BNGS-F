switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:

            LastProduct()

            //Ultimo LOte agregado
            function last(value) {
                  axios.get(`${url}/Product/GetLastLot/${value}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    document.getElementById('NoLot').value = res.data + 1
                                    Classification()
                              }
                        })
            }

            function removeOptions(selectElement) {
                  var i, L = selectElement.options.length - 1;
                  for (i = L; i >= 1; i--) {
                        selectElement.remove(i);
                  }
            }

            // funcion para Cargar Classification al campo <select>
            function Classification() {
                  var select = document.getElementById("ClassificationSelect");
                  axios.get(`${url}/Classification/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              removeOptions(select)
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].description
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = data[i].id;
                                    select.appendChild(option);
                              }
                              $('#ClassificationSelect').selectpicker('refresh');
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

            //Cargar el Valor de la Photo
            var loadFile = function (event, id) {
                  var image = document.getElementById(id);
                  image.src = URL.createObjectURL(event.target.files[0]);
            };

            //Function Convertir Photo en Base64
            function Img(Photo) {
                  const canvas = document.createElement('canvas');
                  const ctx = canvas.getContext('2d');
                  // Set width and height
                  canvas.width = 500;
                  canvas.height = 300;
                  // Draw the image
                  ctx.drawImage(Photo, 0, 0, canvas.width, canvas.height);
                  var dataURL = canvas.toDataURL("image/png");
                  Photo = dataURL.replace(/^data:image\/(png|jpg);base64,/, "")
                  return Photo
            }

            //Eliminar Photo
            function deleteI(output) {
                  document.getElementById(output).src = ""
            }

            //Limpiar Inputs
            function cancel() {
                  document.getElementById('ClassificationInput').value = ''
                  document.getElementById('ClassificationSelect').value = ''
                  document.getElementById('InitialV').value = ''
                  document.getElementById('Description').value = ''
                  document.getElementById('Note').value = ''
                  document.getElementById('Type').value = ''
                  document.getElementById('Ubication').value = ''
                  document.getElementById('Color').value = ''
                  document.getElementById('Origin').value = ''
                  document.getElementById('Condition').value = ''
                  document.getElementById('Time').value = ''
                  document.getElementById('Chassis').value = ''
                  document.getElementById('output').src = ''
                  document.getElementById('output1').src = ''
                  document.getElementById('output2').src = ''
                  document.getElementById('output3').src = ''
                  document.getElementById('output4').src = ''
                  $('#Type').selectpicker('refresh');
                  $('#ClassificationSelect').selectpicker('refresh');
            }

            // Confirmación Subasta C o A
            function save() {
                  AuctionProduct()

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

            //Guardar Lote
            function saveData() {
                  //Espere unos segundos
                  waiting()

                  var Classification = document.getElementById('ClassificationInput').value
                  var ClassificationSelect = document.getElementById('ClassificationSelect').value
                  var No = document.getElementById('No').value
                  var NoLot = document.getElementById('NoLot').value
                  var InitialV = + document.getElementById('InitialV').value
                  var Description = document.getElementById('Description').value
                  var Note = document.getElementById('Note').value
                  var Ubication = document.getElementById('Ubication').value
                  var Color = document.getElementById('Color').value
                  var Type = document.getElementById('Type').value
                  var Origin = document.getElementById('Origin').value
                  var Condition = document.getElementById('Condition').value
                  var Time = document.getElementById('Time').value
                  var Chassis = document.getElementById('Chassis').value
                  var Photo1 = document.getElementById('output').src
                  var Photo2 = document.getElementById('output1').src
                  var Photo3 = document.getElementById('output2').src
                  var Photo4 = document.getElementById('output3').src
                  var Photo5 = document.getElementById('output4').src
                  if (Photo1 != '') {
                        Photo1 = Img(document.getElementById('output'))
                  }
                  if (Photo2 != '') {
                        Photo2 = Img(document.getElementById('output1'))
                  }
                  if (Photo3 != '') {
                        Photo3 = Img(document.getElementById('output2'))
                  }
                  if (Photo4 != '') {
                        Photo4 = Img(document.getElementById('output3'))
                  }
                  if (Photo5 != '') {
                        Photo5 = Img(document.getElementById('output4'))
                  }

                  switch (true) {
                        case Classification == '' && ClassificationSelect == '' || No == '' || NoLot == '' || NoLot == 0 || InitialV == '' || InitialV == 0 || Description == '' || Type == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos, Categoría, No.Subasta, No.Lote, Valor Inicial, Descripción",
                                    icon: "warning",
                              });
                              break;
                        default:
                              if (Classification != '') {
                                    axios.get(`${url}/Product/GetId/${NoLot}/${No}`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                if (res.status == 200) {
                                                      swal({
                                                            title: "No. Lote Existente",
                                                            text: "El Sistema Aumentará automaticamente el Valor del Lote",
                                                            icon: "warning",
                                                      });
                                                      NoLot = NoLot + 1;
                                                }
                                          })
                                          .catch(function (error) {
                                                if (error.response) {
                                                      axios.post(`${url}/Classification/Post`, {
                                                            Description: Classification,
                                                      }).then(function (response) {
                                                            axios.post(`${url}/Product/Post`, {
                                                                  Description: Description,
                                                                  Color: Color,
                                                                  Time: Time,
                                                                  Chassis: Chassis,
                                                                  Origin: Origin,
                                                                  Ubication: Ubication,
                                                                  Condition: Condition,
                                                                  Note: Note,
                                                                  NoLot: NoLot,
                                                                  InitialV: InitialV,
                                                                  FinalV: 0,
                                                                  Percent1: 0,
                                                                  Percent2: 0,
                                                                  Type: Type,
                                                                  RoutePhoto1: Photo1,
                                                                  RoutePhoto2: Photo2,
                                                                  RoutePhoto3: Photo3,
                                                                  RoutePhoto4: Photo4,
                                                                  RoutePhoto5: Photo5,
                                                                  AuctionID: No,
                                                                  ClassificationID: response.data,
                                                                  OffererID: 0,
                                                            }).then(function (response) {
                                                                  swal({
                                                                        title: 'Lote Guardado',
                                                                        text: 'Ha Guardado el Lote Correctamente',
                                                                        icon: `success`,
                                                                        buttons: false,
                                                                        timer: 2000
                                                                  })
                                                                  last(No)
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
                              else if (ClassificationSelect != '') {
                                    axios.get(`${url}/Product/GetId/${NoLot}/${No}`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                if (res.status == 200) {
                                                      swal({
                                                            title: "No. Lote Existente",
                                                            text: "El Sistema Aumentará automaticamente el Valor del Lote",
                                                            icon: "warning",
                                                      });
                                                      NoLot = NoLot + 1;
                                                }
                                          })
                                          .catch(function (error) {
                                                axios.get(`${url}/Classification/GetId/${ClassificationSelect}`, {
                                                })
                                                      .then(function (res) {
                                                            axios.post(`${url}/Product/Post`, {
                                                                  Description: Description,
                                                                  Color: Color,
                                                                  Time: Time,
                                                                  Chassis: Chassis,
                                                                  Note: Note,
                                                                  Origin: Origin,
                                                                  Ubication: Ubication,
                                                                  NoLot: NoLot,
                                                                  InitialV: InitialV,
                                                                  FinalV: 0,
                                                                  Percent1: 0,
                                                                  Percent2: 0,
                                                                  RoutePhoto1: Photo1,
                                                                  RoutePhoto2: Photo2,
                                                                  RoutePhoto3: Photo3,
                                                                  RoutePhoto4: Photo4,
                                                                  Type: Type,
                                                                  RoutePhoto5: Photo5,
                                                                  AuctionID: No,
                                                                  ClassificationID: res.data,
                                                                  OffererID: 0,
                                                                  Condition: Condition,
                                                            }).then(function (response) {
                                                                  swal({
                                                                        title: 'Lote Guardado',
                                                                        text: 'Ha Guardado el Lote Correctamente',
                                                                        icon: `success`,
                                                                        buttons: false,
                                                                        timer: 2000
                                                                  })
                                                                  last(No)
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
                              }
                              break;
                  }
            }

            //Escribir No
            document.getElementById('No').addEventListener("keyup", function (event) {
                  last(document.getElementById('No').value)
            });

            // Espere unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            //INputs enter
            document.getElementById('NoLot').addEventListener("keyup", function (event) {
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

            document.getElementById('InitialV').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Color').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Origin').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Time').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Chassis').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Ubication').addEventListener("keyup", function (event) {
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

            document.getElementById('Condition').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('Description').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('ClassificationInput').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });
            break;
}