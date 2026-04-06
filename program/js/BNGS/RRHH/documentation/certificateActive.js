switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            //Arrays de Letras month y days
            var months = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
            var days = [
                  "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez",
                  "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte",
                  "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
                  "treinta", "treinta y uno"
            ]

            var LetterSalary;
            var IdEmployed = 0;
            var Initial
            const dateActual = new Date()
            var dayActual
            var monthActual
            var day
            var month
            var year

            initials()
            dateActualF()

            //Asignando datos de fecha Actual 

            function GetEmployed() {
                  //Request Get Datatable
                  axios.get(`${url}/Employed/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $(document).ready(function () {
                                          var table = $('#table').DataTable({

                                                //Agregando datos recibidos a aray data
                                                data: res.data,

                                                //Columnas de las tablas
                                                columns: [
                                                      {
                                                            data: null,
                                                            className: "center",
                                                            defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\"  data-placement=\"top\" id=\"details\"  class=\"btn btn-outline-primary\"> Detalles</button><button data-toggle=\"tooltip\" title=\"Historial\"  data-placement=\"top\" id=\"trackingButton\"  class=\"btn btn-outline-danger\"> Historial</button></div>"
                                                      },
                                                      { data: 'identityCard' },
                                                      { data: 'name' },
                                                      { data: 'position' },
                                                      { data: 'departament' },
                                                      { data: 'admissionDate' }
                                                ],
                                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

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
                                                IdEmployed = data.id

                                                swal({
                                                      title: 'Empleado Seleccionado',
                                                      text: 'Ha seleccionado al empleado satisfactoriamente',
                                                      icon: `success`,
                                                      buttons: false,
                                                      timer: 1000

                                                })
                                                axios.get(`${url}/Employed/GetSalary/${data.identityCard}`, {
                                                })
                                                      .then(function (res) {
                                                            if (res.status == 200) {
                                                                  LetterSalary = res.data
                                                            }
                                                      })
                                                      .catch(function (error) {
                                                            if (error.response) {
                                                                  swal({
                                                                        title: "Empleado sin Salario",
                                                                        text: `No hay sido agregado el Salario de ${data.name}`,
                                                                        icon: "warning",
                                                                  });
                                                            }
                                                      });
                                          });

                                          // Al hacer click en los botones
                                          $('#table tbody').on('click', 'button', function () {
                                                var action = this.id;
                                                var data = table.row($(this).parents('tr')).data();

                                                //Boton Detalles
                                                if (action == 'details') {
                                                      Photo = document.getElementById('Photo')
                                                      Photo.src = ''
                                                      axios.get(`${url}/Employed/GetPhoto/${data.identityCard}`, {
                                                            responseType: 'json'
                                                      })
                                                            .then(function (data) {
                                                                  Photo.src = data.data.photo;
                                                            })
                                                            .catch(function (error) {
                                                                  if (error.response) {
                                                                        swal({
                                                                              title: "Imagen no Encontrada",
                                                                              icon: "warning",
                                                                              timer: 3000,
                                                                              buttons: false
                                                                        });
                                                                  }
                                                            });
                                                      document.getElementById('TypeEmployed').value = data.typeEmployed
                                                      document.getElementById('TypePaysheet').value = data.typePaysheet
                                                      document.getElementById('DateOfBirth').value = data.dateOfBirth
                                                      document.getElementById('OtherInstitutions').value = data.otherInstitutions
                                                      document.getElementById('TimeStatus').value = data.timeStatus
                                                      document.getElementById('City').value = data.city
                                                      document.getElementById('Address').value = data.address
                                                      document.getElementById('Telephone').value = data.telephone
                                                      document.getElementById('Phone').value = data.phone
                                                      document.getElementById('Email').value = data.email
                                                      document.getElementById('CivilStatus').value = data.civilStatus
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
                                                      document.getElementById('AdmissionDate').value = data.admissionDate
                                                      $("#detailsEmployed").modal();

                                                      e.stopPropagation()
                                                }

                                                /*Boton Historial */
                                                else if (action == 'trackingButton') {

                                                      //Limpiar Tabla
                                                      $('#tableTracking').DataTable().clear();
                                                      $('#tableTracking').DataTable().destroy();
                                                      Tracking(data.identityCard)
                                                      $('#tracking').modal();
                                                      e.stopPropagation()
                                                }
                                          });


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


            //Historial de Vacaciones
            function Tracking(IdentityC) {
                  //Request Get Datatable
                  axios.get(`${url}/Certificate/GetTracking/${IdentityC}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $('#tableTracking').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'identityCard' },
                                                { data: 'name' },
                                                { data: 'departament' },
                                                { data: 'type' },
                                                { data: 'user' },
                                                { data: 'nameUser' },
                                                { data: 'dateUser' },


                                          ],
                                          aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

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

            function initials() {
                  var I1 = localStorage.getItem('User').split('').slice(0, 1)
                  var I2 = localStorage.getItem('User').split('').slice(1, 2)
                  Initial = I1 + I2
            }

            function dateActualF() {
                  dayActual = dateActual.getDate()
                  dayActual = days[dayActual - 1]
                  monthActual = months[dateActual.getMonth()]
            }

            //sustantiveDepartament de Departamento
            function sustantiveDepartament(departamento) {
                  departamento = departamento.split(" ", 1)
                  if (departamento == 'OFICINA' || departamento == 'COMISIÓN' || departamento == 'DIVISIÓN' || departamento == 'DIRECCIÓN' || departamento == 'SECCIÓN' || departamento == 'VENTANILLA' || departamento == 'SUB-DIRECCIÓN') {
                        return 'la'
                  }
                  else if (departamento == "SERVICIO") {
                        return ''
                  }
                  else {
                        return 'el'
                  }
            }

            function divisionAdmission(admissionDate) {
                  var elem = admissionDate.split('/')
                  day = elem[0]
                  month = elem[1]
                  year = elem[2]
                  month = months[month - 1]
            }

            function cleanSelect() {
                  document.getElementById('selectCertificate').value = ""
                  $('#selectCertificate').selectpicker('refresh');
            }

            document.getElementById('selectCertificate').addEventListener("change", function (event) {
                  var Certificate = document.getElementById('selectCertificate').value
                  cleanSelect()
                  if (!IdEmployed) {
                        swal({
                              title: "Empleado no seleccionado",
                              text: "Debe seleccionar al Empleado antes de generar el PDF",
                              icon: "warning",
                        });
                  } else {
                        switch (Certificate) {

                              //AFP
                              case '1':
                                    $("#afpModal").modal();
                                    break;

                              //Certificación 
                              case '2':
                                    actualCertificate()
                                    break;

                              //Dirigido a 
                              case '3':
                                    $("#addressed").modal();
                                    break;

                              //CGR Pensión
                              case '4':
                                    cgrPension()
                                    break;

                              //Solicitud de Atención al Usuario
                              case '5':
                                    atentionUser()
                                    break;

                              //Solicitud de Pensión por Jubilación
                              case '6':
                                    retirementPension()
                                    break;
                        }
                  }
            });

            //Certificación
            function actualCertificate() {
                  cleanSelect()
                  axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var data = res.data
                                    var sustantive = sustantiveDepartament(data.departament)
                                    divisionAdmission(data.admissionDate)
                                    axios.post(`${url}/Certificate/Post`, {
                                          Name: data.name,
                                          Departament: data.departament,
                                          IdentityCard: data.identityCard,
                                          Note: '',
                                          Type: 'Certificación Actual',
                                          User: localStorage.getItem('User'),
                                          NameUser: localStorage.getItem('User'),
                                          DateUser: new Date(),
                                          EmployedID: +IdEmployed
                                    }).then(function (response) {
                                          var paragraph = `Hacemos constar que el Sr(a). ${data.name}, portador(a) de la Cédula de Identidad y Electoral No. ${data.identityCard}, labora en esta Institución desde el ${day} de ${month} del año ${year}, desempeñando el cargo de ${data.position} en ${sustantive} ${data.departament}, devengando un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100).
                                          `;
                                          var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                          specialElementHandlers = {
                                                '#bypassme': function (element, renderer) {
                                                      return true
                                                }
                                          };

                                          //Generador de PDF
                                          var doc = new jsPDF("p", "mm", "a4");

                                          //Encabezado 
                                          doc.setFont("Times-Roman");
                                          doc.setFontSize(20);
                                          doc.setFontType('bold')
                                          doc.text(82, 85, 'CERTIFICACIÓN')

                                          doc.setFontSize(14);
                                          doc.setFontType('normal')
                                          doc.text(paragraph, 18, 100, { maxWidth: 180.5, align: "justify" })
                                          doc.text(parting, 18, 135, { maxWidth: 180.5, align: "justify" })

                                          //Finalización
                                          doc.setFontType('normal')
                                          doc.text(94, 170, 'Atentamente,');
                                          doc.setFontType('bold')
                                          doc.text(93, 195, 'Wendy Leites');
                                          doc.setFontType('normal')
                                          doc.text(75, 200, 'Directora de Recursos Humanos');
                                          doc.setFontType('italic')
                                          doc.text(35, 225, `WL/${Initial}.`);

                                          //Nombre del PDF
                                          doc.save('Certificación Actual de ' + data.name + '.pdf');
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
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Servidor",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    })
                              }
                        });
            }

            //Función de AFP
            function generateAFP() {
                  cleanSelect()
                  var addressedTo = document.getElementById('addressedToAFP').value;
                  axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var data = res.data
                                    divisionAdmission(data.admissionDate)
                                    axios.post(`${url}/Certificate/Post`, {
                                          Name: data.name,
                                          Departament: data.departament,
                                          IdentityCard: data.identityCard,
                                          Note: '',
                                          Type: 'AFP',
                                          User: localStorage.getItem('User'),
                                          NameUser: localStorage.getItem('User'),
                                          DateUser: new Date(),
                                          EmployedID: +IdEmployed
                                    }).then(function (response) {

                                          //Ocultar Modal 
                                          $('#afpModal').modal('hide');

                                          var paragraph = `Por medio de la presente certificamos que el Sr(a). ${data.name}, portador(a) de la Cédula de Identidad y Electoral No. ${data.identityCard}, labora en esta Institución desde el ${day} de ${month} del año ${year}, ocupando el puesto de ${data.position}, con un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100), su horario de trabajo es de lunes a viernes, desde las 8:00 a.m hasta las 4:00 p.m, actualmente se encuentra de licencia permanente.
                                                `;
                                          var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                          var doc = new jsPDF("p", "mm", "a4");
                                          doc.setFont("Times-Roman");
                                          doc.setFontSize(14);

                                          //Encabezado
                                          doc.text(26, 85, 'Señores')
                                          doc.setFontType('bold')
                                          doc.text(26, 90, addressedTo)
                                          doc.setFontType('normal')
                                          doc.text(26, 95, 'Ciudad.-')
                                          doc.text(26, 115, 'Distinguidos Señores:')

                                          doc.setFontSize(14);
                                          doc.setFontType('normal')
                                          doc.text(paragraph, 26, 130, { maxWidth: 165, align: "justify" })
                                          doc.text(parting, 26, 170, { maxWidth: 165, align: "justify" })

                                          //Finalización
                                          doc.text(94, 205, 'Atentamente,');
                                          doc.setFontType('bold')
                                          doc.text(93, 225, 'Wendy Leites');
                                          doc.setFontType('normal')
                                          doc.text(75, 230, 'Directora de Recursos Humanos');
                                          doc.setFontType('italic')
                                          doc.text(35, 250, `WL/${Initial}.`);

                                          doc.save('AFP de ' + data.name + '.pdf');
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
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Este Usuario no Existe",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                          buttons: {
                                                Ok: true
                                          },
                                    })
                                          .then((value) => {
                                                switch (value) {
                                                      case "Ok":
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                      default:
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                }

                                          });
                              }
                        });

            }

            //Función de Dirigido a 
            function generateAddressed() {

                  cleanSelect()
                  var addressedTo = document.getElementById('addressedTo').value


                  switch (addressedTo) {

                        // Campo Vacío de addressedTo 
                        case null || "":
                              swal({
                                    title: "Campo Vacío",
                                    text: "Debe rellenar el campo de Dirigido para continuar",
                                    icon: "warning",
                              });
                              break;

                        default:
                              axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                divisionAdmission(data.admissionDate)
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: data.name,
                                                      Departament: data.departament,
                                                      IdentityCard: data.identityCard,
                                                      Note: '',
                                                      Type: 'AFP',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: +IdEmployed
                                                }).then(function (response) {
                                                      //Ocultar Modal

                                                      var sustantive = sustantiveDepartament(data.departament)
                                                      $('#addressed').modal('hide');
                                                      var paragraph = `Hacemos constar que el Sr(a). ${data.name}, portador(a) de la Cédula de Identidad y Electoral No. ${data.identityCard}, labora en esta Institución desde el ${day} de ${month} del año ${year}, desempeñando el cargo de ${data.position} en ${sustantive} ${data.departament}, devengando un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100).
                                                      `;
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      var doc = new jsPDF("p", "mm", "a4");

                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(14);

                                                      //Inicio de Certificado
                                                      doc.text(26, 85, 'Señores')
                                                      doc.setFontType('bold')
                                                      doc.text(26, 90, addressedTo)
                                                      doc.setFontType('normal')
                                                      doc.text(26, 95, 'Ciudad.-')
                                                      doc.text(26, 115, 'Distinguidos Señores:')


                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 26, 130, { maxWidth: 165, align: "justify" })
                                                      doc.text(parting, 26, 165, { maxWidth: 165, align: "justify" })

                                                      //parting
                                                      doc.text(94, 195, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 225, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 230, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 250, `WL/${Initial}.`);

                                                      doc.save('DG de ' + data.name + '.pdf');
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
                                    })
                                    .catch(function (error) {
                                          if (error.response) {
                                                swal({
                                                      title: "Este Usuario no Existe",
                                                      text: "Contactarse con Mesa de Ayuda",
                                                      icon: "error",
                                                      buttons: {
                                                            Ok: true
                                                      },
                                                })
                                                      .then((value) => {
                                                            switch (value) {
                                                                  case "Ok":
                                                                        localStorage.clear();
                                                                        window.location.replace('/index.html')
                                                                        break;
                                                                  default:
                                                                        localStorage.clear();
                                                                        window.location.replace('/index.html')
                                                                        break;
                                                            }

                                                      });
                                          }
                                    });
                              break;
                  }
            }

            //Certificación CGR Pension 
            function cgrPension() {
                  axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var data = res.data
                                    divisionAdmission(data.admissionDate)

                                    axios.post(`${url}/Certificate/Post`, {
                                          Name: data.name,
                                          Departament: data.departament,
                                          IdentityCard: data.identityCard,
                                          Note: '',
                                          Type: 'Contraloría General de la República (Pensión)',
                                          User: localStorage.getItem('User'),
                                          NameUser: localStorage.getItem('User'),
                                          DateUser: new Date(),
                                          EmployedID: +IdEmployed
                                    }).then(function (response) {
                                          var sustantive = sustantiveDepartament(data.departament)

                                          var paragraph = `Hacemos constar que el Sr(a). ${data.name}, portador(a) de la Cédula de Identidad y Electoral No. ${data.identityCard}, labora en esta Institución desde el ${day} de ${month} del año ${year}, desempeñando el cargo de ${data.position} en ${sustantive} ${data.departament}, devengando un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100), actualmente se encuentra en proceso de pensión.
                                                `;
                                          var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                          //Generador de PDF
                                          var doc = new jsPDF("p", "mm", "a4");
                                          doc.setFont("Times-Roman");
                                          doc.setFontSize(14);

                                          //Encabezado 
                                          doc.text(26, 85, 'Señores')
                                          doc.setFontType('bold')
                                          doc.text(26, 90, 'Contraloría General de la República')
                                          doc.setFontType('normal')
                                          doc.text(26, 95, 'Ciudad.-')
                                          doc.text(26, 115, 'Distinguidos Señores:')

                                          doc.text(paragraph, 26, 130, { maxWidth: 165, align: "justify" })
                                          doc.text(parting, 26, 170, { maxWidth: 165, align: "justify" })

                                          //Finalización
                                          doc.text(94, 205, 'Atentamente,');
                                          doc.setFontType('bold')
                                          doc.text(93, 225, 'Wendy Leites');
                                          doc.setFontType('normal')
                                          doc.text(75, 230, 'Directora de Recursos Humanos');

                                          doc.setFontType('italic')
                                          doc.text(35, 250, `WL/${Initial}.`);

                                          //Nombre de PDF
                                          doc.save('CGR Pensión de ' + data.name + '.pdf');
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
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Este Usuario no Existe",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                          buttons: {
                                                Ok: true
                                          },
                                    })
                                          .then((value) => {
                                                switch (value) {
                                                      case "Ok":
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                      default:
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                }

                                          });
                              }
                        });
            }

            // Atencion al Usuario
            function atentionUser() {
                  axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var data = res.data
                                    var sustantive = sustantiveDepartament(data.departament)
                                    divisionAdmission(data.admissionDate)
                                    axios.post(`${url}/Certificate/Post`, {
                                          Name: data.name,
                                          Departament: data.departament,
                                          IdentityCard: data.identityCard,
                                          Note: '',
                                          Type: 'Atención al Usuario',
                                          User: localStorage.getItem('User'),
                                          NameUser: localStorage.getItem('User'),
                                          DateUser: new Date(),
                                          EmployedID: +IdEmployed
                                    }).then(function (response) {

                                          var paragraph = `Hacemos constar que el Sr(a). ${data.name}, portador(a) de la Cédula de Identidad y Electoral No. ${data.identityCard}, labora en esta Institución desde el ${day} de ${month} del año ${year}, desempeñando el cargo de ${data.position} en ${sustantive} ${data.departament}, devengando un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100).
                                                `;
                                          var parting = `La presente certificación se expide a solicitud de la parte interesada,con la finalidad de solicitar el traspaso de la AFP al Sistema de Reparto (Ley 379-81), dado en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                          specialElementHandlers = {
                                                '#bypassme': function (element, renderer) {
                                                      return true
                                                }
                                          };

                                          //Generador de PDF
                                          var doc = new jsPDF("p", "mm", "a4");

                                          doc.setFont("Times-Roman");
                                          doc.setFontSize(14);

                                          //Inicio de Certificado
                                          doc.text(26, 85, 'Señores')
                                          doc.setFontType('bold')
                                          doc.text(26, 90, 'Dirección de Información y Defensa de los Afiliados de')
                                          doc.text(26, 95, 'Seguridad Social')
                                          doc.text(140, 115, 'Atención al Usuario')
                                          doc.setFontType('normal')
                                          doc.text(26, 100, 'Av. Tiradentes No. 33, Ens. Naco')
                                          doc.text(26, 105, 'Ciudad.')

                                          doc.text(26, 125, 'Distinguidos Señores:')


                                          doc.setFontSize(14);
                                          doc.setFontType('normal')
                                          doc.text(paragraph, 26, 135, { maxWidth: 165, align: "justify" })
                                          doc.text(parting, 26, 170, { maxWidth: 165, align: "justify" })

                                          //parting
                                          doc.text(94, 215, 'Atentamente,');
                                          doc.setFontType('bold')
                                          doc.text(80, 235, 'César Julio Cedeño Ávila');
                                          doc.setFontType('normal')
                                          doc.text(70, 240, 'Director General de Bienes Nacionales');
                                          doc.text(65, 245, 'Honorífico del Consejo Estatal del Azúcar (CEA)');
                                          doc.setFontType('italic')
                                          doc.text(35, 255, `CJCA/${Initial}.`);

                                          //Nombre del PDF
                                          doc.save('Atención al Usuario de ' + data.name + '.pdf');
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
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Este Usuario no Existe",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                          buttons: {
                                                Ok: true
                                          },
                                    })
                                          .then((value) => {
                                                switch (value) {
                                                      case "Ok":
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                      default:
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                }

                                          });
                              }
                        });

            }

            //Solicitud de Pensión por Jubilación
            function retirementPension() {
                  axios.get(`${url}/Employed/GetById/${IdEmployed}`, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    var data = res.data
                                    divisionAdmission(data.admissionDate)
                                    var sustantive = sustantiveDepartament(data.departament)

                                    axios.post(`${url}/Certificate/Post`, {
                                          Name: data.name,
                                          Departament: data.departament,
                                          IdentityCard: data.identityCard,
                                          Note: '',
                                          Type: 'Solicitud de Pensión por Jubilación',
                                          User: localStorage.getItem('User'),
                                          NameUser: localStorage.getItem('User'),
                                          DateUser: new Date(),
                                          EmployedID: +IdEmployed
                                    }).then(function (response) {
                                          var years = dateActual.getFullYear() - year
                                          //Generador de PDF
                                          var doc = new jsPDF("p", "mm", "a4");

                                          doc.setFont("Times-Roman");
                                          doc.setFontSize(12);

                                          //Encabezado 
                                          doc.setFontType('normal')
                                          doc.text(26, 85, 'Al')
                                          doc.setFontType('bold')
                                          doc.text(65, 85, ': Juan Rosa')
                                          doc.text(67, 90, 'Director General de Jubilaciones y Pensiones a Cargo del Estado')
                                          doc.setFontType('normal')
                                          doc.text(67, 95, 'Ministerio de Hacienda')
                                          doc.text(67, 100, 'Su Despacho')

                                          doc.text(26, 115, 'Asunto')
                                          doc.text(65, 115, `: Solicitud de Pensión por Jubilación a favor del Sr(a).`)
                                          doc.setFontSize(11);
                                          doc.text(67, 120, `${data.name}`)
                                          doc.setFontSize(12);
                                          doc.text(26, 135, 'Anexo')
                                          doc.text(65, 135, ': -Formulario de solicitud de Pensión')
                                          doc.text(67, 140, '-Certificación de Cargos de las Instituciones que ha laborado.')
                                          doc.text(67, 145, '-Certificación de los últimos 36 month de sueldos.')
                                          doc.text(67, 150, '-Acta de Nacimiento Legalizada.')
                                          doc.text(67, 155, '-Copia Cédula de Identidad Electoral')
                                          doc.text(67, 160, '-Dos(02) fotos 2x2')

                                          doc.text(67, 170, 'Cortésmente, por este medio le hacemos formal remisión de la solicitud de')
                                          var paragraph = `pensión por Jubilación, formulada a este despacho para el Sr(a). ${data.name}, portador(a) de la cédula de identidad y electoral No. ${data.identityCard}, empleado de esta institución desde el ${day} de ${month} del ${year} hasta la fecha actual, devengando un sueldo mensual de ${data.salary} (${LetterSalary} pesos con ${data.salary.slice(-2)}/100). Hacemos esta solicitud con la finalidad de que sus buenos oficios sea sometido a la elevada consideración del Excelentísimo Señor Presidente Constitucional de la República. El Sr(a). ${data.name} ha laborado en el Estado por más de ${years} años.`;
                                          doc.text(paragraph, 26, 175, { maxWidth: 167.5, align: "justify" })

                                          //parting
                                          doc.text(94, 215, 'Atentamente,');
                                          doc.setFontType('bold')
                                          doc.text(80, 235, 'César Julio Cedeño Ávila');
                                          doc.setFontType('normal')
                                          doc.text(70, 240, 'Director General de Bienes Nacionales');
                                          doc.text(65, 245, 'Honorífico del Consejo Estatal del Azúcar (CEA)');
                                          doc.setFontType('italic')
                                          doc.text(35, 255, `CJCA/${Initial}.`);

                                          //Nombre del PDF
                                          doc.save('Solicitud de Pensión por Jubilación de ' + data.name + '.pdf');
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
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Este Usuario no Existe",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                          buttons: {
                                                Ok: true
                                          },
                                    })
                                          .then((value) => {
                                                switch (value) {
                                                      case "Ok":
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                      default:
                                                            localStorage.clear();
                                                            window.location.replace('/index.html')
                                                            break;
                                                }

                                          });
                              }
                        });
            }

            //Enter Input
            document.getElementById('addressedToAFP').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        generateAFP()
                  }
            });

            document.getElementById('addressedTo').addEventListener("keyup", function (event) {
                  if (event.keyCode === 13) {
                        event.preventDefault();
                        generateAddressed()
                  }
            });
            break;
}