switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var DateA = new Date()
            var Day
            var Month
            var Id = 0
            var AssignId = 0
            var DescriptionEquipmentID = 0
            var OriginID = 0
            var AddDescription = document.getElementById('AddDescription')
            var AddOrigin = document.getElementById('AddOrigin')

            security()

            function Get() {
                  axios.get(`${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var table = $('#table').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'classification' },
                                                { data: 'description' },
                                                { data: 'originE' },
                                                {
                                                      data: 'cost',
                                                      render: DataTable.render.number(',', '.')
                                                },
                                                { data: 'tradeMark' },
                                                { data: 'exemplar' },
                                                { data: 'year' },
                                                { data: 'color' },
                                                { data: 'chassis' },
                                                { data: 'licensePlate' },
                                                { data: 'serial' },
                                                { data: 'bn' },
                                                { data: 'status' },
                                                { data: 'user' },

                                          ],
                                          aLengthMenu: [[25, 50, 100, -1], [25, 50, 100, "Todos"]],


                                          //Cambiando el Lenguaje por defecto a Español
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

                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          if (data.assignID == 0) {
                                                AssignId = data.assignID
                                                Id = data.id
                                                document.getElementById('Classification').value = data.classificationID

                                                axios.get(`${url}/DescriptionEquipment/GetClassification/${data.classificationID}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            removeOptions(document.getElementById('Description'))
                                                            var datas = res.data;
                                                            for (var i = 0; i < datas.length; i++) {
                                                                  var opt = datas[i].name
                                                                  var option = document.createElement("option");
                                                                  option.textContent = opt;
                                                                  option.value = datas[i].id;
                                                                  document.getElementById('Description').appendChild(option);
                                                            }
                                                            var opt = 'OTROS'
                                                            var option = document.createElement("option");
                                                            option.textContent = opt;
                                                            option.value = '-1';
                                                            document.getElementById('Description').appendChild(option);
                                                            document.getElementById('Origin').value = data.originID
                                                            document.getElementById('Color').value = data.color
                                                            document.getElementById('Cost').value = data.cost
                                                            document.getElementById('Chassis').value = data.chassis
                                                            document.getElementById('LicensePlate').value = data.licensePlate
                                                            document.getElementById('Status').value = data.status
                                                            document.getElementById('TradeMark').value = data.tradeMark
                                                            document.getElementById('Exemplar').value = data.exemplar
                                                            document.getElementById('Serial').value = data.serial
                                                            document.getElementById('BN').value = data.bn
                                                            document.getElementById('Year').value = data.year
                                                            document.getElementById('Description').value = data.descriptionEquipmentID
                                                            $('#Description').selectpicker('refresh');
                                                            $('#Classification').selectpicker('refresh');
                                                            $('#Origin').selectpicker('refresh');
                                                            $('#Status').selectpicker('refresh');

                                                            document.getElementById("add").innerText = 'Editar'
                                                            window.scrollTo(0, 0)

                                                            swal({
                                                                  title: `Datos seleccionado`,
                                                                  icon: `success`,
                                                                  buttons: false,
                                                                  timer: 2000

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
                                          } else {
                                                swal({
                                                      title: `Este Producto ha sido Asignado`,
                                                      icon: `warning`

                                                })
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

            // funcion para Cargar Classification al campo <select>
            function Classification() {
                  var select = document.getElementById("Classification");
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
                              $('#Classification').selectpicker('refresh');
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

            function Origins() {
                  var select = document.getElementById("Origin");
                  axios.get(`${url}/Origin/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              removeOptions(select)
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = data[i].id;
                                    select.appendChild(option);
                              }
                              var opt = 'OTROS'
                              var option = document.createElement("option");
                              option.textContent = opt;
                              option.value = '-1';
                              select.appendChild(option);
                              $('#Origin').selectpicker('refresh');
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

            function save() {
                  waiting()
                  var ClassificationID = document.getElementById('Classification').value
                  confirmID(document.getElementById('Origin').value, 'Origin', 'OriginInput', 'Origin', ClassificationID)
            }

            function saveData() {
                  var ClassificationID = document.getElementById('Classification').value
                  var Description = confirmName(document.getElementById('Description').value, 'Description', 'DescriptionInput')
                  var Color = document.getElementById('Color').value
                  var Year = document.getElementById('Year').value
                  var Chassis = document.getElementById('Chassis').value
                  var OriginE = confirmName(document.getElementById('Origin').value, 'Origin', 'OriginInput')
                  var LicensePlate = document.getElementById('LicensePlate').value
                  var Status = document.getElementById('Status').value
                  var TradeMark = document.getElementById('TradeMark').value
                  var Exemplar = document.getElementById('Exemplar').value
                  var Serial = document.getElementById('Serial').value
                  var Cost = +document.getElementById('Cost').value
                  var BN = document.getElementById('BN').value
                  var User = localStorage.getItem('User')
                  var Date = `${DateA.getFullYear()}-${Month}-${Day}`
                  var DateReal = DateA;
                  switch (true) {
                        case Status == '' || ClassificationID == '' || Description == '' || OriginE == '':
                              swal({
                                    title: "Valor Nulo",
                                    text: "Los * señalados son campos obligatorios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              switch (Id, true) {
                                    case Id == null || Id == 0:
                                          if (document.getElementById('DescriptionInput').value == '' || document.getElementById('DescriptionInput').value == null) {

                                                axios.post(`${url}/Equipment/Post`, {
                                                      Description: Description,
                                                      Color: Color,
                                                      Year: Year,
                                                      Chassis: Chassis,
                                                      OriginE: OriginE,
                                                      LicensePlate: LicensePlate,
                                                      Status: Status,
                                                      TradeMark: TradeMark,
                                                      Exemplar: Exemplar,
                                                      Cost: Cost,
                                                      Serial: Serial,
                                                      BN: BN,
                                                      User: User,
                                                      Date: Date,
                                                      DateReal: DateReal,
                                                      ClassificationID: +ClassificationID,
                                                      OriginID: +OriginID,
                                                      AssignID: 0,
                                                      DescriptionEquipmentID: +document.getElementById('Description').value
                                                }).then(function (response) {
                                                      refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                                                      clean()
                                                      swal({
                                                            title: "Datos Agregados",
                                                            icon: "success",
                                                            buttons: false,
                                                            timer: 3000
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
                                          } else {
                                                axios.get(`${url}/DescriptionEquipment/GetID/${document.getElementById('DescriptionInput').value}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            DescriptionEquipmentID = res.data
                                                            axios.post(`${url}/Equipment/Post`, {
                                                                  Description: Description,
                                                                  Color: Color,
                                                                  Year: Year,
                                                                  Chassis: Chassis,
                                                                  OriginE: OriginE,
                                                                  LicensePlate: LicensePlate,
                                                                  Status: Status,
                                                                  Cost: Cost,
                                                                  TradeMark: TradeMark,
                                                                  Exemplar: Exemplar,
                                                                  Serial: Serial,
                                                                  BN: BN,
                                                                  User: User,
                                                                  Date: Date,
                                                                  DateReal: DateReal,
                                                                  ClassificationID: +ClassificationID,
                                                                  OriginID: +OriginID,
                                                                  AssignID: 0,
                                                                  DescriptionEquipmentID: +DescriptionEquipmentID
                                                            }).then(function (response) {
                                                                  refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                                                                  clean()
                                                                  swal({
                                                                        title: "Datos Agregados",
                                                                        icon: "success",
                                                                        buttons: false,
                                                                        timer: 3000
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
                                                      }).catch(function (error) {
                                                            axios.post(`${url}/DescriptionEquipment/Post`, {
                                                                  Name: document.getElementById('DescriptionInput').value,
                                                                  ClassificationID: +ClassificationID,
                                                            }).then(function (response) {
                                                                  DescriptionEquipmentID = response.data
                                                                  saveData()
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

                                    /* Editar Registro */
                                    case Id != null || Id != 0:
                                          if (document.getElementById('DescriptionInput').value == '' || document.getElementById('DescriptionInput').value == null) {
                                                axios.put(`${url}/Equipment/Put/${Id}`, {
                                                      ID: Id,
                                                      Description: Description,
                                                      Color: Color,
                                                      Year: Year,
                                                      Chassis: Chassis,
                                                      OriginE: OriginE,
                                                      Cost: Cost,
                                                      LicensePlate: LicensePlate,
                                                      Status: Status,
                                                      TradeMark: TradeMark,
                                                      Exemplar: Exemplar,
                                                      Serial: Serial,
                                                      BN: BN,
                                                      User: User,
                                                      Date: Date,
                                                      DateReal: DateReal,
                                                      ClassificationID: +ClassificationID,
                                                      OriginID: +OriginID,
                                                      AssignID: AssignId,
                                                      DescriptionEquipmentID: +document.getElementById('Description').value
                                                }).then(function (response) {
                                                      refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                                                      clean()
                                                      swal({
                                                            title: "Datos Editados",
                                                            icon: "success",
                                                            buttons: false,
                                                            timer: 3000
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
                                          } else {
                                                axios.get(`${url}/DescriptionEquipment/GetID/${document.getElementById('DescriptionInput').value}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            DescriptionEquipmentID = res.data
                                                            axios.put(`${url}/Equipment/Put/${Id}`, {
                                                                  ID: Id,
                                                                  Description: Description,
                                                                  Color: Color,
                                                                  Year: Year,
                                                                  Chassis: Chassis,
                                                                  OriginE: OriginE,
                                                                  LicensePlate: LicensePlate,
                                                                  Cost: Cost,
                                                                  Status: Status,
                                                                  TradeMark: TradeMark,
                                                                  Exemplar: Exemplar,
                                                                  Serial: Serial,
                                                                  BN: BN,
                                                                  User: User,
                                                                  Date: Date,
                                                                  DateReal: DateReal,
                                                                  ClassificationID: +ClassificationID,
                                                                  OriginID: +OriginID,
                                                                  AssignID: AssignId,
                                                                  DescriptionEquipmentID: +DescriptionEquipmentID
                                                            }).then(function (response) {
                                                                  refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                                                                  clean()
                                                                  swal({
                                                                        title: "Datos Editados",
                                                                        icon: "success",
                                                                        buttons: false,
                                                                        timer: 3000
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
                                                      }).catch(function (error) {
                                                            axios.post(`${url}/DescriptionEquipment/Post`, {
                                                                  Name: document.getElementById('DescriptionInput').value,
                                                                  ClassificationID: +ClassificationID,
                                                            }).then(function (response) {
                                                                  DescriptionEquipmentID = response.data
                                                                  saveData()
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
                              break;
                  }
            }

            function confirmName(Data, RealData, DataInput) {
                  if (Data == '-1') {
                        return document.getElementById(DataInput).value
                  } else {
                        var x = document.getElementById(RealData);
                        var i = x.selectedIndex;
                        return x.options[i].text
                  }
            }

            function confirmID(Data, RealData, DataInput, Controller, ClassificationID) {
                  if (Data == '-1') {
                        axios.post(`${url}/${Controller}/Post`, {
                              Name: document.getElementById(DataInput).value,
                              ClassificationID: +ClassificationID,
                        }).then(function (response) {
                              OriginID = +response.data
                              saveData()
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
                        if (RealData == 'Description') {
                              DescriptionEquipmentID = +document.getElementById(RealData).value
                              return DescriptionEquipmentID
                        } else {
                              OriginID = +document.getElementById(RealData).value
                              saveData()
                        }
                  }
            }

            document.getElementById('Classification').addEventListener("change", function (event) {
                  var ClassificationID = document.getElementById('Classification')
                  var select = document.getElementById('Description')
                  axios.get(`${url}/DescriptionEquipment/GetClassification/${ClassificationID.value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              removeOptions(select)
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = data[i].id;
                                    select.appendChild(option);
                              }
                              var opt = 'OTROS'
                              var option = document.createElement("option");
                              option.textContent = opt;
                              option.value = '-1';
                              select.appendChild(option);
                              $('#Description').selectpicker('refresh');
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

            document.getElementById('Description').addEventListener("change", function (event) {
                  if (document.getElementById('Description').value == '-1') {
                        AddDescription.hidden = false
                  }
                  else {
                        AddDescription.hidden = true
                  }

            })

            document.getElementById('Origin').addEventListener("change", function (event) {
                  if (document.getElementById('Origin').value == '-1') {
                        AddOrigin.hidden = false
                  }
                  else {
                        AddOrigin.hidden = true
                  }

            })

            function removeOptions(selectElement) {
                  var i, L = selectElement.options.length - 1;
                  for (i = L; i >= 1; i--) {
                        selectElement.remove(i);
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

            function date() {
                  Day = DateA.getDate()
                  Month = DateA.getMonth() + 1
                  document.getElementById('DateActual').innerHTML = `Listado de ${Day}/${Month}/${DateA.getFullYear()}`
            }

            function clean() {
                  Id = 0
                  Classification()
                  Origins()
                  refreshTable('table', `${url}/Equipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
                  $('input[type="text"]').val('');
                  $('input[type="date"]').val('');
                  $('input[type="number"]').val('');
                  $('select').val('');
                  $('#Classification').selectpicker('refresh');
                  $('#Description').selectpicker('refresh');
                  $('#Origin').selectpicker('refresh');
                  $('#Status').selectpicker('refresh');
                  AddOrigin.hidden = true
                  AddDescription.hidden = true
            }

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

            document.getElementById('Color').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('Year').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('Serial').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('BN').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('TradeMark').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('Exemplar').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('Chassis').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });
            document.getElementById('LicensePlate').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        save()()
                  }
            });

            break;
}