switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            // Seguridad
            security()
            Classification()

            //Variables Global
            var Id;

            //Lista General
            function GetAll() {
                  axios.get(`${url}/Product/GetAll`, {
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
                                                      defaultContent: "<div><button data-toggle=\"tooltip\" title=\"Editar\"  data-placement=\"top\" id=\"buttonEdit\"  class=\"btn btn-primary\">Editar</button><button data-toggle=\"tooltip\" title=\"Visualización\"  data-placement=\"top\" id=\"visualizacion\"  class=\"btn btn-success\">Visualización</button></div>"
                                                },
                                                { data: 'auctionID' },
                                                { data: 'noLot' },
                                                { data: 'type' },
                                                { data: 'description' },
                                                { data: 'ubication' },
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
                                                { data: 'condition' },
                                                { data: 'color' },
                                                { data: 'chassis' },
                                                { data: 'time' },
                                                { data: 'origin' },
                                                { data: 'note' },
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
                                                                  if (data.finalV == 0 || data.finalV == null) {

                                                                        $("#edition").modal();
                                                                        document.getElementById('NoE').value = data.auctionID
                                                                        document.getElementById('NoLotE').value = data.noLot
                                                                        document.getElementById('InitialVE').value = data.initialV
                                                                        document.getElementById('DescriptionE').value = data.description
                                                                        document.getElementById('NoteE').value = data.note
                                                                        document.getElementById('UbicationE').value = data.ubication
                                                                        document.getElementById('ColorE').value = data.color
                                                                        document.getElementById('OriginE').value = data.origin
                                                                        document.getElementById('ConditionE').value = data.condition
                                                                        document.getElementById('TimeE').value = data.time
                                                                        document.getElementById('ChassisE').value = data.chassis
                                                                        document.getElementById('TypeE').value = data.type
                                                                        document.getElementById('ClassificationSelectE').value = `${data.classificationID}`
                                                                        $('#ClassificationSelectE').selectpicker('refresh');
                                                                        $('#TypeE').selectpicker('refresh');

                                                                        axios.get(`${url}/Product/GetPP/${data.noLot}/${data.auctionID}`, {
                                                                              responseType: 'json'
                                                                        })
                                                                              .then(function (res) {
                                                                                    if (res.status == 200) {
                                                                                          document.getElementById('output').src = res.data.routePhoto1
                                                                                          document.getElementById('output1').src = res.data.routePhoto2
                                                                                          document.getElementById('output2').src = res.data.routePhoto3
                                                                                          document.getElementById('output3').src = res.data.routePhoto4
                                                                                          document.getElementById('output4').src = res.data.routePhoto5
                                                                                    }
                                                                              })
                                                                              .catch(function (error) {
                                                                                    if (error.response) {
                                                                                          swal({
                                                                                                title: "No posee imagenes",
                                                                                                icon: "warning",
                                                                                                timer: 1000,
                                                                                                buttons: false

                                                                                          });
                                                                                          document.getElementById('output').src = ""
                                                                                          document.getElementById('output1').src = ""
                                                                                          document.getElementById('output2').src = ""
                                                                                          document.getElementById('output3').src = ""
                                                                                          document.getElementById('output4').src = ""

                                                                                    }
                                                                              });

                                                                  }
                                                                  else {
                                                                        swal({
                                                                              title: `Lote Rematado`,
                                                                              text: `Este Lote ha sido Rematado`,
                                                                              icon: `warning`
                                                                        })
                                                                  }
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
                                          else {
                                                axios.get(`${url}/Classification/GetName/${data.classificationID}`, {
                                                })
                                                      .then(function (data) {
                                                            document.getElementById('ClassificationSelectV').value = `${data.data}`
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
                                                $("#visualization").modal();
                                                document.getElementById('NoV').value = data.auctionID
                                                document.getElementById('NoLotV').value = data.noLot
                                                document.getElementById('InitialVV').value = data.initialV
                                                document.getElementById('DescriptionV').value = data.description
                                                document.getElementById('NoteV').value = data.note
                                                document.getElementById('UbicationV').value = data.ubication
                                                document.getElementById('ColorV').value = data.color
                                                document.getElementById('OriginV').value = data.origin
                                                document.getElementById('ConditionV').value = data.condition
                                                document.getElementById('TimeV').value = data.time
                                                document.getElementById('ChassisV').value = data.chassis
                                                document.getElementById('TypeV').value = data.type
                                                $('#TypeV').selectpicker('refresh');

                                                axios.get(`${url}/Product/GetPP/${data.noLot}/${data.auctionID}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            if (res.status == 200) {
                                                                  document.getElementById('output-0').src = res.data.routePhoto1
                                                                  document.getElementById('output-1').src = res.data.routePhoto2
                                                                  document.getElementById('output-2').src = res.data.routePhoto3
                                                                  document.getElementById('output-3').src = res.data.routePhoto4
                                                                  document.getElementById('output-4').src = res.data.routePhoto5
                                                            }
                                                      })
                                                      .catch(function (error) {
                                                            if (error.response) {
                                                                  swal({
                                                                        title: "No posee imagenes",
                                                                        icon: "warning",
                                                                        timer: 1000,
                                                                        buttons: false
                                                                  });
                                                                  document.getElementById('output-0').src = ""
                                                                  document.getElementById('output-1').src = ""
                                                                  document.getElementById('output-2').src = ""
                                                                  document.getElementById('output-3').src = ""
                                                                  document.getElementById('output-4').src = ""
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

            //Eliminar Imagen
            function deleteI(output) {
                  document.getElementById(output).src = ""
            }

            //Cargar el Valor de la Imagen
            var loadFile = function (event, id) {
                  var image = document.getElementById(id);
                  image.src = URL.createObjectURL(event.target.files[0]);
            };

            //Function Convertir Imagen en Base64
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

            function confirmPhoto(Photo, id) {
                  var location = window.location
                  if (Photo == location) {
                        return '';
                  } else {
                        return Img(document.getElementById(id))
                  }
            }

            //search Lote o Subasta
            function search() {

                  //Espere unos segundos
                  //waiting()

                  var No = document.getElementById('No').value
                  var NoLot = document.getElementById('NoLot').value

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
                              refreshTable('table', `${url}/Product/GetAuction/${No}`)
                              break;
                        default:
                              refreshTable('table', `${url}/Product/GetPAuction/${No}/${NoLot}`)
                              break;
                  }

            }

            //save Subasta
            function save() {

                  //Espere unos segundos
                  waiting()

                  var ClassificationSelect = +document.getElementById('ClassificationSelectE').value
                  var No = document.getElementById('NoE').value
                  var NoLot = document.getElementById('NoLotE').value
                  var InitialV = + document.getElementById('InitialVE').value
                  var Description = document.getElementById('DescriptionE').value
                  var Note = document.getElementById('NoteE').value
                  var Ubication = document.getElementById('UbicationE').value
                  var Color = document.getElementById('ColorE').value
                  var Type = document.getElementById('TypeE').value
                  var Origin = document.getElementById('OriginE').value
                  var Condition = document.getElementById('ConditionE').value
                  var Time = document.getElementById('TimeE').value
                  var Chassis = document.getElementById('ChassisE').value
                  var Photo1 = confirmPhoto(document.getElementById('output').src, 'output')
                  var Photo2 = confirmPhoto(document.getElementById('output1').src, 'output1')
                  var Photo3 = confirmPhoto(document.getElementById('output2').src, 'output2')
                  var Photo4 = confirmPhoto(document.getElementById('output3').src, 'output3')
                  var Photo5 = confirmPhoto(document.getElementById('output4').src, 'output4')

                  switch (true) {
                        case No == '' || NoLot == '' | InitialV == '' || Description == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos, Categoría, No.Subasta, No.Lote, Valor Inicial, Descripción",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.put(`${url}/Product/PutPhoto/${Id}`,
                                    {
                                          ID: Id,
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
                                          ClassificationID: ClassificationSelect,
                                          OffererID: 0,
                                    }).then(function (response) {
                                          $("#edition").modal('hide');
                                          swal({
                                                title: 'Lote Editado',
                                                text: 'Ha Editado el Lote Correctamente',
                                                icon: `success`,
                                                buttons: false,
                                                timer: 3000
                                          })
                                          refreshTable('table', `${url}/Product/GetAll`)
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

            // Espere unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            // funcion para Cargar Classification al campo <select>
            function Classification() {
                  var select = document.getElementById("ClassificationSelectE");
                  axios.get(`${url}/Classification/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].description
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = data[i].id;
                                    select.appendChild(option);
                              }
                              $('#ClassificationSelectE').selectpicker('refresh');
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

            document.getElementById('NoLotE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('NoE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('InitialVE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('ColorE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('ConditionE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('OriginE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('TimeE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('ChassisE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('UbicationE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            document.getElementById('NoteE').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()
                  }
            });

            break;
}