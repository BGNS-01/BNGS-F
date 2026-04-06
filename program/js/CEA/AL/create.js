switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var AddDescription = document.getElementById('AddDescription')

            security()

            function save() {
                  waiting()
                  Photo = new Image()
                  Photo = document.getElementById('output');

                  //Recuerda Siempre cambiar el Src
                  if (Photo.src == `${window.location.origin}/images/profile/profile.png`) {
                        Photo = ""
                  } else {
                        Photo = Img(Photo)
                  }
                  var DescriptionID = confirmName(document.getElementById('Description').value, 'Description', 'DescriptionInput')
                  var Amount = +document.getElementById('Amount').value
                  var UnitCost = +document.getElementById('UnitCost').value
                  var InputType = document.getElementById('InputType').value
                  var ConditionActive = document.getElementById('ConditionActive').value
                  var TradeMark = document.getElementById('TradeMark').value
                  var Exemplar = document.getElementById('Exemplar').value
                  var Year = document.getElementById('Year').value
                  var Serial = document.getElementById('Serial').value
                  var Color = document.getElementById('Color').value
                  var BN = document.getElementById('BN').value
                  var Chassis = document.getElementById('Chassis').value
                  var LicensePlate = document.getElementById('LicensePlate').value
                  var Race = document.getElementById('Race').value
                  var ClassificationID = +document.getElementById('Classification').value
                  var DepartamentID = +document.getElementById('Departament').value
                  var GroupPropertyID = +document.getElementById('GroupProperty').value
                  var ProvinceID = +document.getElementById('Province').value
                  var TypeID = +document.getElementById('Type').value
                  var TypePropertyID = +document.getElementById('TypeProperty').value
                  var UnitID = +document.getElementById('Unit').value
                  var Classifications = nameC(document.getElementById('Classification'))
                  var Departaments = nameC(document.getElementById('Departament'))
                  var GroupPropertys = nameC(document.getElementById('GroupProperty'))
                  var Provinces = nameC(document.getElementById('Province'))
                  var Types = nameC(document.getElementById('Type'))
                  var TypePropertys = nameC(document.getElementById('TypeProperty'))
                  var Units = nameC(document.getElementById('Unit'))
                  var Descriptions = nameC(document.getElementById('Description'))

                  switch (true) {
                        case ClassificationID == '' || DescriptionID == '':
                              swal({
                                    title: "Valor Nulo",
                                    text: "Los * señalados son campos obligatorios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              if (document.getElementById('DescriptionInput').value == '' || document.getElementById('DescriptionInput').value == null) {
                                    axios.post(`${url}/CEAEquipment/Post`, {
                                          DescriptionID: +document.getElementById('Description').value,
                                          Amount: Amount,
                                          UnitCost: UnitCost,
                                          InputType: InputType,
                                          Amount: Amount,
                                          TradeMark: TradeMark,
                                          Exemplar: Exemplar,
                                          Year: Year,
                                          Serial: Serial,
                                          Color: Color,
                                          BN: BN,
                                          Chassis: Chassis,
                                          LicensePlate: LicensePlate,
                                          Race: Race,
                                          Photo: Photo,
                                          ClassificationID: ClassificationID,
                                          DepartamentID: DepartamentID,
                                          GroupPropertyID: GroupPropertyID,
                                          ProvinceID: ProvinceID,
                                          TypeID: TypeID,
                                          TypePropertyID: TypePropertyID,
                                          UnitID: UnitID,
                                          Classifications: Classifications,
                                          Descriptions: Descriptions,
                                          Departaments: Departaments,
                                          GroupPropertys: GroupPropertys,
                                          Provinces: Provinces,
                                          Types: Types,
                                          TypePropertys: TypePropertys,
                                          Units: Units,
                                          ConditionActive: ConditionActive,
                                          Date: new Date(),
                                          User: localStorage.getItem('User')
                                    }).then(function (response) {
                                          window.location.replace('./List.html')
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
                                    axios.get(`${url}/CEADescription/GetID/${document.getElementById('DescriptionInput').value}`, {
                                          responseType: 'json'
                                    })
                                          .then(function (res) {
                                                DescriptionID = res.data
                                                axios.post(`${url}/CEAEquipment/Post`, {
                                                      DescriptionID: +DescriptionID,
                                                      Amount: Amount,
                                                      UnitCost: UnitCost,
                                                      InputType: InputType,
                                                      Amount: Amount,
                                                      TradeMark: TradeMark,
                                                      Exemplar: Exemplar,
                                                      Year: Year,
                                                      Serial: Serial,
                                                      Color: Color,
                                                      BN: BN,
                                                      Chassis: Chassis,
                                                      LicensePlate: LicensePlate,
                                                      Race: Race,
                                                      Photo: Photo,
                                                      ClassificationID: ClassificationID,
                                                      DepartamentID: DepartamentID,
                                                      GroupPropertyID: GroupPropertyID,
                                                      ProvinceID: ProvinceID,
                                                      TypeID: TypeID,
                                                      TypePropertyID: TypePropertyID,
                                                      UnitID: UnitID,
                                                      Classifications: Classifications,
                                                      Departaments: Departaments,
                                                      GroupPropertys: GroupPropertys,
                                                      Provinces: Provinces,
                                                      Descriptions: document.getElementById('DescriptionInput').value,
                                                      Types: Types,
                                                      TypePropertys: TypePropertys,
                                                      Units: Units,
                                                      ConditionActive: ConditionActive,
                                                      Date: new Date(),
                                                      User: localStorage.getItem('User')
                                                }).then(function (response) {
                                                      window.location.replace('./List.html')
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
                                                axios.post(`${url}/CEADescription/Post`, {
                                                      Name: document.getElementById('DescriptionInput').value,
                                                      ClassificationID: +ClassificationID,
                                                }).then(function (response) {
                                                      DescriptionID = response.data
                                                      save()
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

            function confirmName(Data, RealData, DataInput) {
                  if (Data == '-1') {
                        return document.getElementById(DataInput).value
                  } else {
                        var x = document.getElementById(RealData);
                        var i = x.selectedIndex;
                        return x.options[i].text
                  }
            }

            function nameC(RealData) {
                  if (RealData.value == '') {
                        return '';
                  }
                  else {
                        var x = RealData;
                        var i = x.selectedIndex;
                        return x.options[i].text
                  }
            }

            document.getElementById('Classification').addEventListener("change", function (event) {
                  var ClassificationID = document.getElementById('Classification')
                  var select = document.getElementById('Description')
                  axios.get(`${url}/CEADescription/GetClassification/${ClassificationID.value}`, {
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

            function clean() {
                  Id = 0
                  Classification()
                  Origins()
                  refreshTable('table', `${url}/CEAEquipment/GetDate/${DateA.getFullYear()}-${Month}-${Day}`)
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

            function Classification() {
                  var select = document.getElementById("Classification");
                  axios.get(`${url}/CEAClassification/GetAll`, {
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

            function Types() {
                  var select = document.getElementById("Type");
                  axios.get(`${url}/CEAType/GetAll`, {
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
                              select.appendChild(option);
                              $('#Type').selectpicker('refresh');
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

            function TypesProperty() {
                  var select = document.getElementById("TypeProperty");
                  axios.get(`${url}/CEATypeProperty/GetAll`, {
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
                              select.appendChild(option);
                              $('#TypeProperty').selectpicker('refresh');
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

            function GroupProperty() {
                  var select = document.getElementById("GroupProperty");
                  axios.get(`${url}/CEAGroupProperty/GetAll`, {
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
                              select.appendChild(option);
                              $('#GroupProperty').selectpicker('refresh');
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

            function Departaments() {
                  var select = document.getElementById("Departament");
                  axios.get(`${url}/CEADepartament/GetAll`, {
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
                              select.appendChild(option);
                              $('#Departament').selectpicker('refresh');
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

            function Provinces() {
                  var select = document.getElementById("Province");
                  axios.get(`${url}/CEAProvince/GetAll`, {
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
                              select.appendChild(option);
                              $('#Province').selectpicker('refresh');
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

            function Unit() {
                  var select = document.getElementById("Unit");
                  axios.get(`${url}/CEAUnit/GetAll`, {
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
                              select.appendChild(option);
                              $('#Unit').selectpicker('refresh');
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
            var loadFile = function (event) {
                  var photo = document.getElementById('output');
                  photo.src = URL.createObjectURL(event.target.files[0]);
            };

            //Function Convertir Photo en Base64
            function Img(Photo) {
                  const canvas = document.createElement('canvas');
                  const ctx = canvas.getContext('2d');
                  // Set width and height
                  canvas.width = Photo.naturalWidth;
                  canvas.height = Photo.naturalHeight;
                  // Draw the photo
                  ctx.drawImage(Photo, 0, 0);
                  var dataURL = canvas.toDataURL("photo/png");
                  Photo = dataURL.replace(/^data:photo\/(png|jpg);base64,/, "")
                  return Photo
            }

            //Eliminar Photo
            function deletePhoto() {
                  document.getElementById('output').src = `/images/profile/profile.png`
            }


            /* document.getElementById('Color').addEventListener("keyup", function (event) {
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
            }); */

            break;
}