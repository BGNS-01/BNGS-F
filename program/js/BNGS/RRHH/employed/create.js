switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            ListCategory("Category", "CostLunch")
            //Variable
            var Photo;


            //Guardar Photo
            function save() {

                  //Espere unos segundos
                  waiting()

                  Photo = new Image()
                  Photo = document.getElementById('output');

                  //Recuerda Siempre cambiar el Src
                  if (Photo.src == `${window.location.origin}/images/profile/profile.png`) {
                        Photo = ""
                  } else {
                        Photo = Img(Photo)
                  }

                  //Inputs de Id
                  var TypeEmployed = document.getElementById('TypeEmployed').value
                  var Category = document.getElementById('Category').value
                  var Group = document.getElementById('Group').value
                  var TypePaysheet = document.getElementById('TypePaysheet').value
                  var Name = document.getElementById('Name').value
                  var IdentityCard = document.getElementById('IdentityCard').value
                  var DateOfBirth = document.getElementById('DateOfBirth').value
                  if (DateOfBirth == "") {
                        DateOfBirth = ""
                  } else {
                        DateOfBirth = editionDate(document.getElementById('DateOfBirth').value)

                  }
                  var City = document.getElementById('City').value
                  var Address = document.getElementById('Address').value
                  var Telephone = document.getElementById('Telephone').value
                  var Phone = document.getElementById('Phone').value
                  var Email = document.getElementById('Email').value
                  var CivilStatus = knowValue(document.querySelectorAll('input[name="CivilStatus"]:checked'))
                  var Children = document.getElementById('Children').value
                  var Position = document.getElementById('Position').value
                  var ActualPosition = document.getElementById('ActualPosition').value
                  var OtherInstitutions = document.getElementById('OtherInstitutions').value
                  var TimeStatus = document.getElementById('TimeStatus').value
                  var Salary = document.getElementById('Salary').value
                  var AdmissionDate = document.getElementById('AdmissionDate').value
                  if (AdmissionDate == "") {
                        AdmissionDate = ""
                  } else {
                        AdmissionDate = editionDate(document.getElementById('AdmissionDate').value)
                  }
                  var Departament = document.getElementById('Departament').value
                  var AFP = document.getElementById('AFP').value
                  var ARS = document.getElementById('ARS').value
                  var BloodType = document.getElementById('BloodType').value
                  var MedicalCondition = document.getElementById('MedicalCondition').value
                  var Observations = document.getElementById('Observations').value
                  var State = document.getElementById('State').value
                  var AdmissionDate2 = editionDate(document.getElementById('AdmissionDate2').value)
                  var DepartureDate2 = editionDate(document.getElementById('DepartureDate2').value)
                  var DepartureDate = editionDate(document.getElementById('DepartureDate').value)

                  if (CivilStatus == undefined) {
                        CivilStatus = ""
                  } else {
                        CivilStatus = CivilStatus
                  }

                  switch (Name, IdentityCard, true) {

                        case Name == "" || IdentityCard == "":
                              swal({
                                    title: "Campo Vacío",
                                    text: "Debe rellenar los Campos Vacíos para continuar",
                                    icon: "warning",
                              });
                              break;

                        //Crear Empleado
                        default:

                              //Confirmar IdentityCard exista
                              axios.get(`${url}/Employed/CreateIdentityCard/${IdentityCard}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                swal({
                                                      title: "Esta Cédula se encuentra en el Sistema",
                                                      text: "Favor Confirmar los datos",
                                                      icon: "error",
                                                });
                                          }
                                    }).catch(function (error) {
                                          if (error.response) {

                                                //Crear Empleado
                                                axios.post(`${url}/Employed/Post`, {
                                                      Photo: Photo,
                                                      TypeEmployed: TypeEmployed,
                                                      TypePaysheet: TypePaysheet,
                                                      Name: Name,
                                                      IdentityCard: IdentityCard,
                                                      DateOfBirth: DateOfBirth,
                                                      City: City,
                                                      Address: Address,
                                                      Telephone: Telephone,
                                                      Phone: Phone,
                                                      Email: Email,
                                                      CivilStatus: CivilStatus,
                                                      Children: Children,
                                                      Position: Position,
                                                      ActualPosition: ActualPosition,
                                                      OtherInstitutions: OtherInstitutions,
                                                      TimeStatus: TimeStatus,
                                                      Salary: Salary,
                                                      AdmissionDate: AdmissionDate,
                                                      Departament: Departament,
                                                      AFP: AFP,
                                                      ARS: ARS,
                                                      BloodType: BloodType,
                                                      MedicalCondition: MedicalCondition,
                                                      Observations: Observations,
                                                      DepartureDate: DepartureDate,
                                                      State: State,
                                                      AdmissionDate2: AdmissionDate2,
                                                      DepartureDate2: DepartureDate2,
                                                      Category: Category,
                                                      Group: Group
                                                }).then(function (response) {
                                                      axios.post(`${url}/TrackingEmployed/Post`, {
                                                            TypeEmployed: TypeEmployed,
                                                            TypePaysheet: TypePaysheet,
                                                            Name: Name,
                                                            IdentityCard: IdentityCard,
                                                            DateOfBirth: DateOfBirth,
                                                            City: City,
                                                            Address: Address,
                                                            Telephone: Telephone,
                                                            Phone: Phone,
                                                            Email: Email,
                                                            CivilStatus: CivilStatus,
                                                            Children: Children,
                                                            Position: Position,
                                                            ActualPosition: ActualPosition,
                                                            OtherInstitutions: OtherInstitutions,
                                                            TimeStatus: TimeStatus,
                                                            Salary: Salary,
                                                            AdmissionDate: AdmissionDate,
                                                            DepartureDate: DepartureDate,
                                                            State: State,
                                                            AdmissionDate2: AdmissionDate2,
                                                            DepartureDate2: DepartureDate2,
                                                            Departament: Departament,
                                                            AFP: AFP,
                                                            ARS: ARS,
                                                            BloodType: BloodType,
                                                            MedicalCondition: MedicalCondition,
                                                            Observations: Observations,
                                                            Date: new Date(),
                                                            Category: Category,
                                                            Group: Group,
                                                            User: localStorage.getItem('User'),
                                                            Changes: 'Se ha creado el Usuario',
                                                      }).then(function (response) {

                                                            //Enviar a Lista Empleado
                                                            window.location.replace('./ListEmployed.html')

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
                              break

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

            //Cargar el Valor de la Photo
            var loadFile = function (event) {
                  var photo = document.getElementById('output');
                  photo.src = URL.createObjectURL(event.target.files[0]);
            };

            //Convertir Fecha Común en Fecha Español
            function editionDate(date) {
                  if (date == "" || date == null || date == 'null') {
                        return ""
                  } else {
                        var elem = date.split('-')
                        dia = elem[0]
                        mes = elem[1]
                        year = elem[2]
                        return `${year}/${mes}/${dia}`
                  }
            }

            //Saber el Valor de RadioButton 
            function knowValue(value) {
                  for (const rb of value) {
                        if (rb.checked) {
                              value = rb.value;
                              //console.log(value)
                              return value;
                        }
                  }
            }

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
                  document.getElementById('output').src = "images/profile/profile.png"
            }

            function ListCategory(Id, get) {
                  var select = document.getElementById(Id);
                  axios.get(`${url}/${get}/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].position
                                    var el = document.createElement("option");
                                    el.textContent = opt;
                                    el.value = opt;
                                    el.className = 'List'
                                    select.appendChild(el);
                              }
                              $(`#${Id}`).selectpicker('refresh');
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

            function Get() {
                  var select = document.getElementById("Departament");
                  axios.get(`${url}/Departament/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              var data = res.data;
                              for (var i = 0; i < data.length; i++) {
                                    var opt = data[i].name
                                    var option = document.createElement("option");
                                    option.textContent = opt;
                                    option.value = opt;
                                    select.appendChild(option);
                              }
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

            function identity() {
                  var identity = document.getElementById('IdentityCard').value
                  switch (true) {
                        case identity.length < 11:
                              break;
                        case identity.length == 11:
                              document.getElementById('IdentityCard').value = [identity.slice(0, 3), '-', identity.slice(3, 10), '-', identity.slice(10, 11)].join('')
                              break;
                        case identity.length == 13:
                              break;
                  }
            }
            break;
}


