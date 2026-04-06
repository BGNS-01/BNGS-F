switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
            departaments()
            ListCategory("Category", "CostLunch")
            //Variables Importantes
            var Id = 0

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

            var loadFile = function (event) {
                  var photo = document.getElementById('photoUpdate');
                  photo.src = URL.createObjectURL(event.target.files[0]);
            };

            function deletePhoto() {
                  document.getElementById('photoUpdate').src = ""
            }

            //Function Editar
            function save() {

                  //Espere unos segundos
                  waiting()

                  //Tomar toso los valores de los Inputs
                  var TypeEmployed = document.getElementById('TypeEmployed').value
                  var TypePaysheet = document.getElementById('TypePaysheet').value
                  var Name = document.getElementById('Name').value
                  var IdentityCard = document.getElementById('IdentityCard').value
                  var DateOfBirth = editionDate2(document.getElementById('DateOfBirth').value)
                  var City = document.getElementById('City').value
                  var Address = document.getElementById('Address').value
                  var Telephone = document.getElementById('Telephone').value
                  var Phone = document.getElementById('Phone').value
                  var Email = document.getElementById('Email').value
                  var CivilStatus = radioValue(document.querySelectorAll('input[name="CivilStatus"]:checked'))
                  var Children = document.getElementById('Children').value
                  var Position = document.getElementById('Position').value
                  var ActualPosition = document.getElementById('ActualPosition').value
                  var OtherInstitutions = document.getElementById('OtherInstitutions').value
                  var TimeStatus = document.getElementById('TimeStatus').value
                  var Salary = document.getElementById('Salary').value
                  var AdmissionDate = editionDate2(document.getElementById('AdmissionDate').value)
                  var DepartureDate = editionDate2(document.getElementById('DepartureDate').value)
                  var Departament = document.getElementById('Departament').value
                  var AFP = document.getElementById('AFP').value
                  var ARS = document.getElementById('ARS').value
                  var Category = document.getElementById('Category').value
                  var Group = document.getElementById('Group').value
                  var BloodType = document.getElementById('BloodType').value
                  var MedicalCondition = document.getElementById('MedicalCondition').value
                  var Observations = document.getElementById('Observations').value
                  var State = document.getElementById('State').value
                  var AdmissionDate2 = editionDate2(document.getElementById('AdmissionDate2').value)
                  var DepartureDate2 = editionDate2(document.getElementById('DepartureDate2').value)
                  var Photo = new Image()
                  Photo = document.getElementById("photoUpdate")
                  debugger
                  if (Photo.src == `${window.location.origin}/images/profile/profile.png`) {
                        Photo = ""
                  } else {
                        Photo = Img(Photo)
                  }
                  //Condición
                  switch (Name, IdentityCard, true) {
                        case Name == "" || IdentityCard == "":
                              swal({
                                    title: "Campo Vacío",
                                    text: "Debe rellenar los Campos Vacíos para continuar",
                                    icon: "warning",
                              });
                              break;
                        default:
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
                                    State: State,
                                    Date: new Date(),
                                    User: localStorage.getItem('User'),
                                    Changes: 'Modificó los Datos',
                                    Category: Category,
                                    Group: Group
                              }).then(function (response) {
                                    axios.post(`${url}/Employed/Put/${Id}`, {
                                          ID: Id,
                                          Photo: '',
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
                                          Photo: Photo,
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

                                          //Refresca Tabla
                                          refreshTable('table', `${url}/Employed/GetAll`)

                                          //Ocultar Modal
                                          $("#editionModal").modal('hide');

                                          //Alerta 
                                          swal({
                                                title: "Empleado Editada",
                                                text: 'La Información del Empleado fue Editada Exitosamente',
                                                icon: "success",
                                                buttons: false,
                                                timer: 2000
                                          });
                                          //Limpiar Campos
                                          resetform()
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


                              break

                  }
            }

            function GetEmployed() {
                  //Request Get Datatable
                  axios.get(`${url}/Employed/GetAll`, {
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
                                                      defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Editar\"  data-placement=\"top\" id=\"update\"  class=\"btn btn-outline-primary\"> Editar</button><button data-toggle=\"tooltip\" title=\"PDF\"  data-placement=\"top\" id=\"pdf\"  class=\"btn btn-outline-danger\"> PDF</button></div>"
                                                },
                                                { data: 'identityCard' },
                                                { data: 'state' },
                                                { data: 'name' },
                                                { data: 'typeEmployed' },
                                                { data: 'typePaysheet' },
                                                { data: 'dateOfBirth' },
                                                { data: 'civilStatus' },
                                                { data: 'position' },
                                                { data: 'departament' },
                                                { data: 'timeStatus' },
                                                { data: 'admissionDate' },
                                                { data: 'departureDate' },
                                                { data: 'bloodType' },
                                                { data: 'afp' },
                                                { data: 'ars' },
                                                { data: 'category' },
                                                { data: 'group' },
                                          ],
                                          aLengthMenu: [[5, 10, 25, 50, 100], [5, 10, 25, 50, 100]],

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

                                    // Al hace click en la fila
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();
                                          Photo = document.getElementById('Photo')
                                          Photo.src = ''
                                          axios.get(`${url}/Employed/GetPhoto/${data.identityCard}`, {
                                                responseType: 'json'
                                          })
                                                .then(function (data) {
                                                      Photo.src = data.data.photo;
                                                })
                                          document.getElementById('TypeEmployed1').value = data.typeEmployed
                                          document.getElementById('TypePaysheet1').value = data.typePaysheet
                                          document.getElementById('DateOfBirth1').value = data.dateOfBirth
                                          document.getElementById('OtherInstitutions1').value = data.otherInstitutions
                                          document.getElementById('TimeStatus1').value = data.timeStatus
                                          document.getElementById('City1').value = data.city
                                          document.getElementById('Address1').value = data.address
                                          document.getElementById('Telephone1').value = data.telephone
                                          document.getElementById('Phone1').value = data.phone
                                          document.getElementById('Email1').value = data.email
                                          document.getElementById('CivilStatus1').value = data.civilStatus
                                          document.getElementById('Children1').value = data.children
                                          document.getElementById('ActualPosition1').value = data.actualPosition
                                          document.getElementById('AFP1').value = data.afp
                                          document.getElementById('ARS1').value = data.ars
                                          document.getElementById('BloodType1').value = data.bloodType
                                          document.getElementById('MedicalCondition1').value = data.medicalCondition
                                          document.getElementById('Observations1').value = data.observations
                                          document.getElementById('IdentityCard1').value = data.identityCard
                                          document.getElementById('Name1').value = data.name
                                          document.getElementById('Category1').value = data.category
                                          document.getElementById('Group1').value = data.group
                                          document.getElementById('Position1').value = data.position
                                          document.getElementById('Salary1').value = data.salary
                                          document.getElementById('Departament1').value = data.departament
                                          document.getElementById('AdmissionDate1').value = data.admissionDate
                                          document.getElementById('StateR').value = data.state
                                          document.getElementById('AdmissionDate2R').value = data.admissionDate2
                                          document.getElementById('DepartureDate2R').value = data.departureDate2
                                          $("#detailsEmployed").modal();

                                          e.stopPropagation()
                                    });

                                    // Al hacer click en los botones
                                    $('#table tbody').on('click', 'button', function () {
                                          var action = this.id;
                                          var data = table.row($(this).parents('tr')).data();

                                          //Boton Detalles
                                          if (action == 'update') {
                                                Id = data.id
                                                document.getElementById('AdmissionDate').value = editionDate(data.admissionDate)
                                                document.getElementById('TypeEmployed').value = data.typeEmployed
                                                document.getElementById('TypePaysheet').value = data.typePaysheet
                                                document.getElementById('OtherInstitutions').value = data.otherInstitutions
                                                document.getElementById('TimeStatus').value = data.timeStatus
                                                document.getElementById('City').value = data.city
                                                document.getElementById('Address').value = data.address
                                                document.getElementById('Telephone').value = data.telephone
                                                document.getElementById('Phone').value = data.phone
                                                document.getElementById('Email').value = data.email
                                                document.getElementById('Children').value = data.children
                                                document.getElementById('ActualPosition').value = data.actualPosition
                                                document.getElementById('AFP').value = data.afp
                                                document.getElementById('ARS').value = data.ars
                                                document.getElementById('BloodType').value = data.bloodType
                                                document.getElementById('MedicalCondition').value = data.medicalCondition
                                                document.getElementById('Observations').value = data.observations
                                                document.getElementById('IdentityCard').value = data.identityCard
                                                document.getElementById('Name').value = data.name
                                                document.getElementById('Position').value = data.position
                                                document.getElementById('Salary').value = data.salary
                                                document.getElementById('Departament').value = data.departament
                                                document.getElementById('State').value = data.state
                                                document.getElementById('DepartureDate').value = editionDate(data.departureDate)
                                                document.getElementById('AdmissionDate2').value = editionDate(data.admissionDate2)
                                                document.getElementById('Category').value = data.category
                                                document.getElementById('Group').value = data.group
                                                document.getElementById('DepartureDate2').value = editionDate(data.departureDate2)

                                                axios.get(`${url}/Employed/GetPhoto/${data.identityCard}`, {
                                                      responseType: 'json'
                                                })
                                                      .then(function (res) {
                                                            Photo = document.getElementById('photoUpdate')
                                                            Photo.src = ''
                                                            Photo.src = res.data.photo;
                                                      })
                                                      .catch(function (error) {
                                                            document.getElementById('photoUpdate').src = `/images/profile/profile.png`
                                                      });
                                                $('#Departament').selectpicker('refresh');
                                                $('#State').selectpicker('refresh');
                                                switch (data.civilStatus, true) {
                                                      case data.civilStatus == 'Soltero(a)':
                                                            document.getElementById('Soltero(a)').checked = true
                                                            break;

                                                      case data.civilStatus == 'Casado(a)':
                                                            document.getElementById('Casado(a)').checked = true
                                                            break;

                                                      case data.civilStatus == 'Divorciado(a)':
                                                            document.getElementById('Divorciado(a)').checked = true
                                                            break;

                                                      case data.civilStatus == 'Unión Libre':
                                                            document.getElementById('Unión Libre').checked = true
                                                            break;
                                                }
                                                switch (data.dateOfBirth, true) {
                                                      case data.dateOfBirth == '' || data.dateOfBirth == null:
                                                            break;

                                                      case data.dateOfBirth != '':
                                                            document.getElementById('DateOfBirth').value = editionDate(data.dateOfBirth)
                                                            break;
                                                }
                                                $('select').selectpicker('refresh');
                                                $("#editionModal").modal();
                                                e.stopPropagation()
                                          }
                                          /* Al hacer click en el boton PDF */
                                          else if (action == 'pdf') {

                                                //Llamar la FUnction getPdf
                                                getPdf(data.typeEmployed, data.name, data.address, data.city, data.civilStatus, data.children,
                                                      data.position, data.salary, data.telephone, data.admissionDate, data.phone, data.departament, data.actualPosition,
                                                      data.dateOfBirth, data.identityCard, data.typePaysheet, data.otherInstitutions, data.timeStatus, data.afp, data.ars, data.bloodType, data.medicalCondition,
                                                      data.observations)
                                                e.stopPropagation()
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

            //Saber el Valor de RadioButton 
            function radioValue(value) {
                  for (const rb of value) {
                        if (rb.checked) {
                              value = rb.value;
                              //console.log(value)
                              return value;
                        }
                  }
            }

            //Saber el Valor de CheckBox
            function checkboxValue(name) {
                  const checkboxes = document.querySelectorAll(`input[name="${name}"]:checked`);
                  let values = [];
                  checkboxes.forEach((checkboxValue) => {
                        values.push(checkboxValue.value);
                  });
                  return values;
            }

            //De Fehca Input a Lista
            function editionDate(date) {
                  if (date == "" || date == null || date == 'null') {
                        return ""
                  } else {
                        var elem = date.split('/')
                        day = elem[0]
                        month = elem[1]
                        year = elem[2]
                        elem = `${year}-${month}-${day}`
                        return elem
                  }
            }

            function editionDate2(date) {
                  if (date == "" || date == null || date == 'null') {
                        return ""
                  } else {
                        var elem = date.split('-')
                        day = elem[0]
                        month = elem[1]
                        year = elem[2]
                        elem = `${year}/${month}/${day}`
                        return elem
                  }
            }

            function resetform() {
                  $('input[type="text"]').val('');
                  $('input[type="date"]').val('');
                  $('input[type="number"]').val('');
                  $('select').val('');
                  document.getElementById("photoUpdate").src = ""
                  document.getElementById("photoUpdate").src == `${window.location.origin}/images/profile/profile.png`

            }

            // Refrescar Tabla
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

            //PDF
            function getPdf(typeEmployed, name, address, city, civilStatus, children, position, salary, telephone, admissionDate, phone, departament, actualPosition, dateOfBirth, identityCard, typePaysheet, otherInstitutions, timeStatus, afp, ars, bloodType, medicalCondition, observations) {
                  typeEmployed = nullValue(typeEmployed)
                  name = nullValue(name)
                  address = nullValue(address)
                  city = nullValue(city)
                  civilStatus = nullValue(civilStatus)
                  children = nullValue(children)
                  position = nullValue(position)
                  salary = nullValue(salary)
                  telephone = nullValue(telephone)
                  admissionDate = nullValue(admissionDate)
                  phone = nullValue(phone)
                  actualPosition = nullValue(actualPosition)
                  dateOfBirth = nullValue(dateOfBirth)
                  identityCard = nullValue(identityCard)
                  typePaysheet = nullValue(typePaysheet)
                  otherInstitutions = nullValue(otherInstitutions)
                  timeStatus = nullValue(timeStatus)
                  afp = nullValue(afp)
                  ars = nullValue(ars)
                  bloodType = nullValue(bloodType)
                  medicalCondition = nullValue(medicalCondition)
                  observations = nullValue(observations)

                  //Get PDF
                  axios.get(`${url}/Employed/GetPdf/${identityCard}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var doc = new jsPDF("p", "mm", "a4");
                                    doc.setFont("Times-Roman");
                                    doc.setFontSize(10);

                                    doc.text(15, 40, "REPÚBLICA DOMINICANA")
                                    doc.text(15, 50, "MINISTERIO DE HACIENDA")
                                    doc.text(15, 60, "DIRECCIÓN GENERAL DE BIENES NACIONALES")
                                    doc.addImage(res.data, 'JPEG', 150, 30, 35, 35);

                                    doc.setFontType('bold')

                                    //NEGRITA
                                    doc.text(15, 75, "DATOS PERSONALES")
                                    doc.text(120, 75, `TIPO DE EMPLEADO:`)

                                    doc.text(15, 85, "NOMBRE COMPLETO:")

                                    doc.text(15, 95, `DIRECCIÓN ACTUAL:`)
                                    doc.text(15, 105, `CIUDAD:`)
                                    doc.text(15, 115, `ESTADO CIVIL:`)
                                    doc.text(15, 125, `HIJOS:`)
                                    doc.text(15, 135, `CARGO:`)

                                    doc.text(15, 145, `SUELDO`)
                                    doc.text(120, 145, `TEL. RESIDENCIA:`)

                                    doc.text(15, 155, `FECHA DE INGRESO:`)
                                    doc.text(120, 155, `TEL. CELULAR: `)

                                    doc.text(15, 165, `DEPARTAMENTO ACTUAL:`)
                                    doc.text(15, 175, `CARGO ACTUAL:`)

                                    doc.text(15, 185, `FECHA DE NACIMIENTO:`)

                                    doc.text(15, 195, `CÉDULA NO.`)
                                    doc.text(120, 195, `TIPO DE NÓMINA:`)

                                    doc.text(15, 205, `LABORÓ EN OTRAS INSTITUCIONES TIEMPO Y DONDE: `)
                                    doc.text(15, 215, `TIEMPO EN EL ESTADO GENERAL: `)

                                    doc.text(15, 225, `AFP AFILIADO: `)
                                    doc.text(15, 235, `ARS AFILIADO: `)

                                    doc.text(15, 245, `TIPO DE SANGRE: `)
                                    doc.text(15, 255, `CONDICIÓN/PADECIMIENTO DE SALUD: `)
                                    doc.text(15, 265, `OBSERVACIONES:`)

                                    doc.setFontType('normal')
                                    doc.text(160, 75, typeEmployed)
                                    doc.text(55, 85, name)
                                    doc.text(55, 95, address)
                                    doc.text(35, 105, city)
                                    doc.text(43, 115, civilStatus)
                                    doc.text(30, 125, children)
                                    doc.text(30, 135, position)
                                    doc.text(30, 145, salary)
                                    doc.text(155, 145, telephone)
                                    doc.text(55, 155, admissionDate)
                                    doc.text(153, 155, phone)
                                    doc.text(65, 165, departament)
                                    doc.text(48, 175, actualPosition)
                                    doc.text(60, 185, dateOfBirth)
                                    doc.text(40, 195, identityCard)
                                    doc.text(153, 195, typePaysheet)
                                    doc.text(120, 205, otherInstitutions)
                                    doc.text(90, 215, timeStatus)
                                    doc.text(45, 225, afp)
                                    doc.text(45, 235, ars)
                                    doc.text(48, 245, bloodType)
                                    doc.text(90, 255, medicalCondition)
                                    doc.text(48, 265, observations)

                                    doc.save('Información de ' + name + '.pdf');
                              }
                              else if (res.status == 404) {
                                    var doc = new jsPDF("p", "mm", "a4");
                                    doc.setFont("Times-Roman");
                                    doc.setFontSize(10);

                                    doc.text(15, 40, "REPÚBLICA DOMINICANA")
                                    doc.text(15, 50, "MINISTERIO DE HACIENDA")
                                    doc.text(15, 60, "DIRECCIÓN GENERAL DE BIENES NACIONALES")

                                    doc.setFontType('bold')

                                    //NEGRITA
                                    doc.text(15, 75, "DATOS PERSONALES")
                                    doc.text(120, 75, `TIPO DE EMPLEADO:`)

                                    doc.text(15, 85, "NOMBRE COMPLETO:")

                                    doc.text(15, 95, `DIRECCIÓN ACTUAL:`)
                                    doc.text(15, 105, `CIUDAD:`)
                                    doc.text(15, 115, `ESTADO CIVIL:`)
                                    doc.text(15, 125, `HIJOS:`)
                                    doc.text(15, 135, `CARGO:`)

                                    doc.text(15, 145, `SUELDO`)
                                    doc.text(120, 145, `TEL. RESIDENCIA:`)

                                    doc.text(15, 155, `FECHA DE INGRESO:`)
                                    doc.text(120, 155, `TEL. CELULAR: `)

                                    doc.text(15, 165, `DEPARTAMENTO ACTUAL:`)
                                    doc.text(15, 175, `CARGO ACTUAL:`)

                                    doc.text(15, 185, `FECHA DE NACIMIENTO:`)

                                    doc.text(15, 195, `CÉDULA NO.`)
                                    doc.text(120, 195, `TIPO DE NÓMINA:`)

                                    doc.text(15, 205, `LABORÓ EN OTRAS INSTITUCIONES TIEMPO Y DONDE: `)
                                    doc.text(15, 215, `TIEMPO EN EL ESTADO GENERAL: `)

                                    doc.text(15, 225, `AFP AFILIADO: `)
                                    doc.text(15, 235, `ARS AFILIADO: `)

                                    doc.text(15, 245, `TIPO DE SANGRE: `)
                                    doc.text(15, 255, `CONDICIÓN/PADECIMIENTO DE SALUD: `)
                                    doc.text(15, 265, `OBSERVACIONES:`)

                                    doc.setFontType('normal')
                                    doc.text(160, 75, typeEmployed)
                                    doc.text(55, 85, name)
                                    doc.text(55, 95, address)
                                    doc.text(35, 105, city)
                                    doc.text(43, 115, civilStatus)
                                    doc.text(30, 125, children)
                                    doc.text(30, 135, position)
                                    doc.text(30, 145, salary)
                                    doc.text(155, 145, telephone)
                                    doc.text(55, 155, admissionDate)
                                    doc.text(153, 155, phone)
                                    doc.text(65, 165, departament)
                                    doc.text(48, 175, actualPosition)
                                    doc.text(60, 185, dateOfBirth)
                                    doc.text(40, 195, identityCard)
                                    doc.text(153, 195, typePaysheet)
                                    doc.text(120, 205, otherInstitutions)
                                    doc.text(90, 215, timeStatus)
                                    doc.text(45, 225, afp)
                                    doc.text(45, 235, ars)
                                    doc.text(48, 245, bloodType)
                                    doc.text(90, 255, medicalCondition)
                                    doc.text(48, 265, observations)

                                    doc.save('Información de ' + name + '.pdf');
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    var doc = new jsPDF("p", "mm", "a4");
                                    doc.setFont("Times-Roman");
                                    doc.setFontSize(10);

                                    doc.text(15, 40, "REPÚBLICA DOMINICANA")
                                    doc.text(15, 50, "MINISTERIO DE HACIENDA")
                                    doc.text(15, 60, "DIRECCIÓN GENERAL DE BIENES NACIONALES")

                                    doc.setFontType('bold')

                                    //NEGRITA
                                    doc.text(15, 75, "DATOS PERSONALES")
                                    doc.text(120, 75, `TIPO DE EMPLEADO:`)

                                    doc.text(15, 85, "NOMBRE COMPLETO:")

                                    doc.text(15, 95, `DIRECCIÓN ACTUAL:`)
                                    doc.text(15, 105, `CIUDAD:`)
                                    doc.text(15, 115, `ESTADO CIVIL:`)
                                    doc.text(15, 125, `HIJOS:`)
                                    doc.text(15, 135, `CARGO:`)

                                    doc.text(15, 145, `SUELDO`)
                                    doc.text(120, 145, `TEL. RESIDENCIA:`)

                                    doc.text(15, 155, `FECHA DE INGRESO:`)
                                    doc.text(120, 155, `TEL. CELULAR: `)

                                    doc.text(15, 165, `DEPARTAMENTO ACTUAL:`)
                                    doc.text(15, 175, `CARGO ACTUAL:`)

                                    doc.text(15, 185, `FECHA DE NACIMIENTO:`)

                                    doc.text(15, 195, `CÉDULA NO.`)
                                    doc.text(120, 195, `TIPO DE NÓMINA:`)

                                    doc.text(15, 205, `LABORÓ EN OTRAS INSTITUCIONES TIEMPO Y DONDE: `)
                                    doc.text(15, 215, `TIEMPO EN EL ESTADO GENERAL: `)

                                    doc.text(15, 225, `AFP AFILIADO: `)
                                    doc.text(15, 235, `ARS AFILIADO: `)

                                    doc.text(15, 245, `TIPO DE SANGRE: `)
                                    doc.text(15, 255, `CONDICIÓN/PADECIMIENTO DE SALUD: `)
                                    doc.text(15, 265, `OBSERVACIONES:`)

                                    doc.setFontType('normal')
                                    doc.text(160, 75, typeEmployed)
                                    doc.text(55, 85, name)
                                    doc.text(55, 95, address)
                                    doc.text(35, 105, city)
                                    doc.text(43, 115, civilStatus)
                                    doc.text(30, 125, children)
                                    doc.text(30, 135, position)
                                    doc.text(30, 145, salary)
                                    doc.text(155, 145, telephone)
                                    doc.text(55, 155, admissionDate)
                                    doc.text(153, 155, phone)
                                    doc.text(65, 165, departament)
                                    doc.text(48, 175, actualPosition)
                                    doc.text(60, 185, dateOfBirth)
                                    doc.text(40, 195, identityCard)
                                    doc.text(153, 195, typePaysheet)
                                    doc.text(120, 205, otherInstitutions)
                                    doc.text(90, 215, timeStatus)
                                    doc.text(45, 225, afp)
                                    doc.text(45, 235, ars)
                                    doc.text(48, 245, bloodType)
                                    doc.text(90, 255, medicalCondition)
                                    doc.text(48, 265, observations)

                                    doc.save('Información de ' + name + '.pdf');
                              }
                        });
            }

            //Cambiar Valor Nulo a String Vacío
            function nullValue(typeEmployed) {
                  if (typeEmployed == null || typeEmployed == "") {
                        return ''
                  }
                  else if (typeEmployed != null) {
                        return typeEmployed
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

            function departaments() {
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