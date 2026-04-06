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
                  axios.get(url + '/Employed/GetAll', {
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
                                                            defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\"  data-placement=\"top\" id=\"details\"  class=\"btn btn-outline-primary\"> Detalles</button><button data-toggle=\"tooltip\" title=\"Historial\"  data-placement=\"top\" id=\"historial\"  class=\"btn btn-outline-danger\"> Historial</button></div>"
                                                      },
                                                      { data: 'identityCard' },
                                                      { data: 'name' },
                                                      { data: 'position' },
                                                      { data: 'departament' }
                                                ],
                                                aLengthMenu: [[05, 10, 25, 50, 100], [05, 10, 25, 50, 100]],

                                                //Cambiando el Lenguaje por defecto a Español
                                                language: {
                                                      "sProcessing": "Procesando...",
                                                      "sLengthMenu": "Mostrar _MENU_ registros",
                                                      "sZeroRecords": "No se encontraron resultados",
                                                      "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                      "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                                                      "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
                                                      "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                                                      "sInfoPostFix": "",
                                                      "sSearch": "Buscar:",
                                                      "sUrl": "",
                                                      "sInfoThousands": ",",
                                                      "sLoadingRecords": "Cargando...",
                                                      "oPaginate": {
                                                            "sFirst": "Primero",
                                                            "sLast": "Último",
                                                            "sNext": "Siguiente",
                                                            "sPrevious": "Anterior"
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
                                                axios.get(url + '/Employed/GetSalaryDesactive/' + data.identityCard, {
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
                                                imgEmpleado.src = ''
                                                var action = this.id;
                                                var data = table.row($(this).parents('tr')).data();

                                                //Boton Detalles
                                                if (action == 'details') {

                                                      const xhr = new XMLHttpRequest();
                                                      xhr.open("GET", url + '/empleado/GetPhoto/' + data.cedula);
                                                      xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
                                                      xhr.send(JSON.stringify(data.cedula));
                                                      xhr.onload = function (response) {
                                                            var respuesta = JSON.parse(xhr.response)
                                                            imgEmpleado.src = respuesta.imagen;
                                                      }
                                                      //Abriendo Modal de Detalles
                                                      $("#detailsEmpleado").modal();
                                                      document.getElementById('TipoEmpleadoDt').value = data.tipoEmpleado
                                                      document.getElementById('TipoNominaDt').value = data.tipoNomina
                                                      document.getElementById('FechaNacimientoEmpleado').value = data.fechaNacimiento
                                                      document.getElementById('OtrasInstitucionesEmpleado').value = data.otrasInstituciones
                                                      document.getElementById('TiempoEstadoEmpleado').value = data.tiempoEstado
                                                      document.getElementById('CiudadEmpleado').value = data.ciudad
                                                      document.getElementById('DireccionEmpleado').value = data.direccionActual
                                                      document.getElementById('TelResidenciaEmpleado').value = data.telResidencia
                                                      document.getElementById('TelCelularEmpleado').value = data.telCelular
                                                      document.getElementById('CorreoElectronicoEmpleado').value = data.correoElectronico
                                                      document.getElementById('EstadoCivilEmpleado').value = data.estadoCivil
                                                      document.getElementById('HijosEmpleado').value = data.hijos
                                                      document.getElementById('cargoActualEmpleado').value = data.cargoActual
                                                      document.getElementById('AFPEmpleado').value = data.afp
                                                      document.getElementById('ARSEmpleado').value = data.ars
                                                      document.getElementById('TipoSangreEmpleado').value = data.tipoSangre
                                                      document.getElementById('CondicionSaludEmpleado').value = data.condicionSalud
                                                      document.getElementById('ObservacionesEmpleado').value = data.observaciones
                                                      document.getElementById('cedulaEmpleado').value = data.cedula
                                                      document.getElementById('nombreEmpleado').value = data.nombres
                                                      document.getElementById('cargoEmpleado').value = data.cargo
                                                      document.getElementById('salarioEmpleado').value = data.salario
                                                      document.getElementById('departamentoEmpleado').value = data.departamento
                                                      document.getElementById('fechaIngresoEmpleado').value = data.fechaIngreso
                                                      if (data.fechaSalida == '') {
                                                            document.getElementById('fechaSalidaEmpleado').value = 'Continua laborando'
                                                      } else {
                                                            document.getElementById('fechaSalidaEmpleado').value = data.fechaSalida
                                                      }
                                                }

                                                /*Boton Historial */
                                                else if (action == 'historial') {

                                                      //Limpiar Tabla
                                                      $('#tableHistorial').DataTable().clear();
                                                      $('#tableHistorial').DataTable().destroy();
                                                      $('#historialCertificado').modal();
                                                      listadoHistorial(data.cedula)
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
                  else if(departamento == "SERVICIO"){
                        return ''
                  }
                  else {
                        return 'el'
                  }
            }

            function resetform() {
                  $('input[type="text"]').val('');
                  $('input[type="date"]').val('');
                  $('input[type="number"]').val('');
                  $('select').val('');

            }

            //Función de MAP 1 periodo
            function map1() {
                  //Valores del Modal
                  var DaysMap = document.getElementById('DaysMap1').value
                  var PeriodVac = document.getElementById('PeriodVacMap1').value
                  var Name = document.getElementById('NameMap1').value.toUpperCase()
                  var Identity = document.getElementById('IdentityMap1').value
                  var Salary = document.getElementById('SalaryMap1').value
                  var Position = document.getElementById('PositionMap1').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentoMap1').value
                  var AdmissionDate = document.getElementById('AdmissionDateMap1').value
                  var DepartureDate = document.getElementById('DepartureDateMap1').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate1(AdmissionDate, DepartureDate)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryMap1').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate == '' || DepartureDate == '' || DaysMap == '' || PeriodVac == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Cantidad de Vacaciones ${DaysMap}, en el Periodo ${PeriodVac}`,
                                                      Type: 'MAP 1 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      // Ocultar Modal 
                                                      $('#map1').modal('hide');

                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100), el cual no disfrutó de sus ${DaysMap} de vacaciones correspondientes al período ${PeriodVac}.
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");
                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(14);

                                                      //Encabezado
                                                      doc.text(26, 85, 'Señores')
                                                      doc.setFontType('bold')
                                                      doc.text(26, 90, 'Ministerio de Administración Pública (MAP)')
                                                      doc.setFontType('normal')
                                                      doc.text(26, 95, 'Ciudad.-')
                                                      doc.text(26, 115, 'Distinguidos Señores:')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 26, 130, { maxWidth: 165, align: "justify" })
                                                      doc.text(parting, 26, 170, { maxWidth: 165, align: "justify" })

                                                      //Finalizacion 
                                                      doc.text(94, 205, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 225, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 230, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 250, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('MAP de ' + Name + '.pdf');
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
                              break;
                  }
            }

            //Función de MAP 2 Periodo 
            function map2() {

                  //Valores del Modal
                  var DaysMap = document.getElementById('DaysMap2').value
                  var PeriodVac = document.getElementById('PeriodVacMap2').value
                  var Name = document.getElementById('NameMap2').value.toUpperCase()
                  var Identity = document.getElementById('IdentityMap2').value
                  var Salary = document.getElementById('SalaryMap2').value
                  var Position = document.getElementById('PositionMap2').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentoMap2').value
                  var AdmissionDate1 = document.getElementById('AdmissionDateMap2').value
                  var DepartureDate1 = document.getElementById('DepartureDateMap2').value
                  var AdmissionDate2 = document.getElementById('AdmissionDateMap2S').value
                  var DepartureDate2 = document.getElementById('DepartureDateMap2S').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate2(AdmissionDate1, DepartureDate1, AdmissionDate2, DepartureDate2)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryMap2').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate1 < AdmissionDate1 || DepartureDate2 < AdmissionDate2:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate1 == '' || DepartureDate1 == '' || AdmissionDate2 == '' || DepartureDate2 == '' || DaysMap == '' || PeriodVac == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Cantidad de Vacaciones ${DaysMap}, en el Periodo ${PeriodVac}`,
                                                      Type: 'MAP 2 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      // Ocultar Modal 
                                                      $('#map2').modal('hide');

                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100), el cual no disfrutó de sus ${DaysMap} de vacaciones correspondientes al período ${PeriodVac}.
                                                     `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");
                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(14);

                                                      //Encabezado
                                                      doc.text(26, 85, 'Señores')
                                                      doc.setFontType('bold')
                                                      doc.text(26, 90, 'Ministerio de Administración Pública (MAP)')
                                                      doc.setFontType('normal')
                                                      doc.text(26, 95, 'Ciudad.-')
                                                      doc.text(26, 115, 'Distinguidos Señores:')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 26, 130, { maxWidth: 165, align: "justify" })
                                                      doc.text(parting, 26, 170, { maxWidth: 165, align: "justify" })

                                                      //Finalizacion 
                                                      doc.text(94, 205, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 225, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 230, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 250, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('MAP de ' + Name + '.pdf');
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
                              break;
                  }
            }

            //Funcion Cancelacion de Empleado 1 Periodo
            function cancelacionEmpleado1() {
                  //Valores del Modal
                  var Name = document.getElementById('NameCan1').value.toUpperCase()
                  var Identity = document.getElementById('IdentityCan1').value
                  var Salary = document.getElementById('SalaryCan1').value
                  var Position = document.getElementById('PositionCan1').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentCan1').value
                  var AdmissionDate = document.getElementById('AdmissionDateCan1').value
                  var DepartureDate = document.getElementById('DepartureDateCan1').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate1(AdmissionDate, DepartureDate)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryCan1').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate == '' || DepartureDate == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} `,
                                                      Type: 'Cancelación de Empleado 1 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#cancelacionEmpleado1').modal('hide');

                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");

                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(20);
                                                      doc.setFontType('bold')

                                                      //Encabezado
                                                      doc.text(80, 85, 'CERTIFICACIÓN')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 18, 100, { maxWidth: 180.5, align: "justify" })
                                                      doc.text(parting, 18, 135, { maxWidth: 180.5, align: "justify" })

                                                      //Finalización
                                                      doc.text(94, 165, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 190, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 195, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 230, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('Certificación Cancelación Empleado de ' + Name + '.pdf');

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
                              break;

                  }
            }

            //Funcion Cancelacion de Empleado 2 Periodo
            function cancelacionEmpleado2() {

                  //Valores del Modal
                  var Name = document.getElementById('NameCan2').value.toUpperCase()
                  var Identity = document.getElementById('IdentityCan2').value
                  var Salary = document.getElementById('SalaryCan2').value
                  var Position = document.getElementById('PositionCan2').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentCan2').value
                  var AdmissionDate = document.getElementById('AdmissionDateCan2').value
                  var DepartureDate = document.getElementById('DepartureDateCan2').value
                  var AdmissionDate2 = document.getElementById('AdmissionDateCan2S').value
                  var DepartureDate2 = document.getElementById('DepartureDateCan2S').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate2(AdmissionDate, DepartureDate, AdmissionDate2, DepartureDate2)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryCan2').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate || DepartureDate2 < AdmissionDate2:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate == '' || DepartureDate == '' || AdmissionDate2 == '' || DepartureDate2 == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} - Fecha Ingreso ${AdmissionDate2}, Fecha de Salida ${DepartureDate2}`,
                                                      Type: 'Cancelación de Empleado 2 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#cancelacionEmpleado2').modal('hide');
                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");

                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(20);
                                                      doc.setFontType('bold')

                                                      //Encabezado
                                                      doc.text(80, 85, 'CERTIFICACIÓN')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 18, 100, { maxWidth: 180.5, align: "justify" })
                                                      doc.text(parting, 18, 140, { maxWidth: 180.5, align: "justify" })

                                                      //Finalización
                                                      doc.text(94, 175, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 200, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 205, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 230, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('Certificación Cancelación Empleado de ' + Name + '.pdf');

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
                              break;
                  }
            }

            //Funcion Cancelacion de Empleado de Seguridad 1 Periodo
            function cancelacionEmpleadoSeg1() {

                  //Valores del Modal
                  var Name = document.getElementById('NameCanS1').value.toUpperCase()
                  var Identity = document.getElementById('IdentityCanS1').value
                  var Salary = document.getElementById('SalaryCanS1').value
                  var AdmissionDate = document.getElementById('AdmissionDateCanS1').value
                  var DepartureDate = document.getElementById('DepartureDateCanS1').value
                  var lastValue = Salary.slice(-2)
                  var date = divisionDate1(AdmissionDate, DepartureDate)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryCanS1').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Salary == '' || AdmissionDate == '' || DepartureDate == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: 'SEGURIDAD',
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} `,
                                                      Type: 'Cancelación de Empleado Seguridad 1 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#cancelacionEmpleadoSeg1').modal('hide');
                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} como SEGURIDAD en el DEPARTAMENTO DE SEGURIDAD, recibía una compensación de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");

                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(20);
                                                      doc.setFontType('bold')

                                                      //Encabezado
                                                      doc.text(80, 85, 'CERTIFICACIÓN')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 18, 100, { maxWidth: 180.5, align: "justify" })
                                                      doc.text(parting, 18, 135, { maxWidth: 180.5, align: "justify" })

                                                      //Finalización
                                                      doc.text(94, 165, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 190, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 195, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 230, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('Certificación Cancelación Seg. Militar de ' + Name + '.pdf');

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
                              break;
                  }
            }

            //Funcion Cancelacion de Empleado 2 Periodo
            function cancelacionEmpleadoSeg2() {

                  //Valores del Modal
                  var Name = document.getElementById('NameCanS2').value.toUpperCase()
                  var Identity = document.getElementById('IdentityCanS2').value
                  var Salary = document.getElementById('SalaryCanS2').value
                  var AdmissionDate = document.getElementById('AdmissionDateCanS2').value
                  var DepartureDate = document.getElementById('DepartureDateCanS2').value
                  var AdmissionDate2 = document.getElementById('AdmissionDateCanS2S').value
                  var DepartureDate2 = document.getElementById('DepartureDateCanS2S').value
                  var lastValue = Salary.slice(-2)
                  var date = divisionDate2(AdmissionDate, DepartureDate, AdmissionDate2, DepartureDate2)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryCanS2').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate || DepartureDate2 < AdmissionDate2:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Salary == '' || AdmissionDate == '' || DepartureDate == '' || AdmissionDate2 == '' || DepartureDate2 == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: 'SEGURIDAD',
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} - Fecha Ingreso ${AdmissionDate2}, Fecha de Salida ${DepartureDate2}`,
                                                      Type: 'Cancelación de Empleado Seguridad 2 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#cancelacionEmpleadoSeg2').modal('hide');
                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} como SEGURIDAD en el DEPARTAMENTO DE SEGURIDAD, recibiendo una compensación de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      //Generador de PDF
                                                      var doc = new jsPDF("p", "mm", "a4");

                                                      doc.setFont("Times-Roman");
                                                      doc.setFontSize(20);
                                                      doc.setFontType('bold')

                                                      //Encabezado
                                                      doc.text(80, 85, 'CERTIFICACIÓN')

                                                      doc.setFontSize(14);
                                                      doc.setFontType('normal')
                                                      doc.text(paragraph, 18, 100, { maxWidth: 180.5, align: "justify" })
                                                      doc.text(parting, 18, 140, { maxWidth: 180.5, align: "justify" })

                                                      //Finalización
                                                      doc.text(94, 175, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(93, 200, 'Wendy Leites');
                                                      doc.setFontType('normal')
                                                      doc.text(75, 205, 'Directora de Recursos Humanos');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 230, `WL/${Initial}.`);

                                                      //Nombre del PDF
                                                      doc.save('Certificación Cancelación Seg. Militar de ' + Name + '.pdf');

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
                              break;
                  }
            }

            //Función Certificado Remitido a Director 1 Periodo
            function certificadodirector1() {

                  //Valores del Modal
                  var addressedTo = document.getElementById('addressedTo1').value
                  var Name = document.getElementById('NameDir1').value.toUpperCase()
                  var Identity = document.getElementById('IdentityDir1').value
                  var Salary = document.getElementById('SalaryDir1').value
                  var Position = document.getElementById('PositionDir1').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentDir1').value
                  var AdmissionDate = document.getElementById('AdmissionDateDir1').value
                  var DepartureDate = document.getElementById('DepartureDateDir1').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate1(AdmissionDate, DepartureDate)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    Salary = `${Intl.NumberFormat().format(document.getElementById('SalaryDir1').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate == '' || DepartureDate == '' || addressedTo == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} `,
                                                      Type: 'Remitida a la Firma del Director 1 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#certificadodirector1').modal('hide');

                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      // Inicio Generador de PDF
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
                                                      doc.text(80, 225, 'César Julio Cedeño Ávila');
                                                      doc.setFontType('normal')
                                                      doc.text(70, 230, 'Director General de Bienes Nacionales');
                                                      doc.text(65, 235, 'Honorífico del Consejo Estatal del Azúcar(CEA)');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 260, `CJCA/WI/${Initial}`);

                                                      //Nombre del Documento
                                                      doc.save('Certificación Remitida a la Firma del Director de ' + Name + '.pdf');

                                                      //Función de Limpiar 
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
                              break;
                  }

            }

            //Función Certificado Remitido a Director 2 Periodo
            function certificadodirector2() {

                  //Valores del Modal
                  var addressedTo = document.getElementById('addressedTo2').value
                  var Name = document.getElementById('NameDir2').value.toUpperCase()
                  var Identity = document.getElementById('IdentityDir2').value
                  var Salary = document.getElementById('SalaryDir2').value
                  var Position = document.getElementById('PositionDir2').value.toUpperCase()
                  var Departament = document.getElementById('DepartamentDir2').value
                  var AdmissionDate = document.getElementById('AdmissionDateDir2').value
                  var DepartureDate = document.getElementById('DepartureDateDir2').value
                  var AdmissionDate2 = document.getElementById('AdmissionDateDir2S').value
                  var DepartureDate2 = document.getElementById('DepartureDateDir2S').value
                  var lastValue = Salary.slice(-2)
                  var sust = sustantiveDepartament(Departament)
                  var date = divisionDate2(AdmissionDate, DepartureDate, AdmissionDate2, DepartureDate2)

                  axios.get(url + '/Certificate/GetSalaryDesactive/' + Salary, {
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    LetterSalary = res.data
                                    sueldo = `${Intl.NumberFormat().format(document.getElementById('SalaryDir2').value)}`
                              }
                        })
                        .catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Valor Nulo",
                                          text: "Debe agregar el valor de Sueldo para continuar",
                                          icon: "warning",
                                    });
                              }
                        });


                  switch (true) {

                        case DepartureDate < AdmissionDate || DepartureDate2 < AdmissionDate2:
                              swal({
                                    title: 'Valor Erroneo',
                                    text: 'La Fecha de Salida es Menor a la Fecha de Ingreso favor verificar',
                                    icon: `error`,
                              })
                              break;

                        case Name == '' || Identity == '' || Position == '' || Salary == '' || Departament == '' || AdmissionDate == '' || DepartureDate == '' || AdmissionDate2 == '' || DepartureDate2 == '':
                              swal({
                                    title: "Campo Vacío",
                                    text: "Rellenar todos los Campos Vacios",
                                    icon: "warning",
                              });
                              break;
                        default:
                              axios.get(url + '/Register/GetName/' + localStorage.getItem('User'), {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                var data = res.data
                                                axios.post(`${url}/Certificate/Post`, {
                                                      Name: Name,
                                                      Departament: Departament,
                                                      IdentityCard: Identity,
                                                      Note: `Fecha Ingreso ${AdmissionDate}, Fecha de Salida ${DepartureDate} -Fecha Ingreso ${AdmissionDate2}, Fecha de Salida ${DepartureDate2} `,
                                                      Type: 'Remitida a la Firma del Director 2 Periodo',
                                                      User: localStorage.getItem('User'),
                                                      NameUser: localStorage.getItem('User'),
                                                      DateUser: new Date(),
                                                      EmployedID: -1
                                                }).then(function (response) {
                                                      //Ocultar el Modal 
                                                      $('#certificadodirector2').modal('hide');

                                                      var paragraph = `Hacemos constar que el Sr(a). ${Name}, portador(a) de la Cédula de Identidad y Electoral No. ${Identity}, laboró en esta Institución desde ${date} desempeñando del cargo de ${Position} en ${sust} ${Departament}, desvengando un sueldo mensual de RD$${Salary} (${LetterSalary} pesos con ${lastValue}/100).
                                                      `
                                                      var parting = `La presente certificación se expide a solicitud de la parte interesada, en la ciudad de Santo Domingo, Distrito Nacional, Capital de la República Dominicana, a los ${dayActual} (${dateActual.getDate()}) días del mes de ${monthActual} del año ${dateActual.getFullYear()}.`

                                                      // Inicio Generador de PDF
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
                                                      doc.text(parting, 26, 175, { maxWidth: 165, align: "justify" })

                                                      //Finalización
                                                      doc.text(94, 205, 'Atentamente,');
                                                      doc.setFontType('bold')
                                                      doc.text(80, 225, 'César Julio Cedeño Ávila');
                                                      doc.setFontType('normal')
                                                      doc.text(70, 230, 'Director General de Bienes Nacionales');
                                                      doc.text(65, 235, 'Honorífico del Consejo Estatal del Azúcar (CEA)');
                                                      doc.setFontType('italic')
                                                      doc.text(35, 260, `CJCA/WI/${Initial}`);


                                                      //Nombre del Documento
                                                      doc.save('Certificación Remitida a la Firma del Director de ' + Name + '.pdf');

                                                      //Función de Limpiar 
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
                              break;
                  }

            }

            document.getElementById('selectCertificate').addEventListener("change", function (event) {
                  var Certificate = document.getElementById('selectCertificate').value
                  cleanSelect()

                  switch (Certificate) {

                        //MAP
                        case '1':
                              //Selección Tipo de Cancelación
                              swal({
                                    title: `Tipo de Certificado MAP`,
                                    icon: `warning`,
                                    buttons: {
                                          button1: " Certificación de 1 Periodo",
                                          button2: "Certificación 2 Periodos"

                                    },
                              })
                                    .then((value) => {

                                          switch (value) {
                                                case "button1":
                                                      departaments('DepartamentoMap1')
                                                      $("#map1").modal();
                                                      break;
                                                case "button2":
                                                      departaments('DepartamentoMap2')
                                                      $("#map2").modal();
                                                      break;
                                          }

                                    });
                              break;

                        //Cancelacion Empleado
                        case '2':
                              //Selección Tipo de Cancelación
                              swal({
                                    title: `Tipo de Cancelación Empleado`,
                                    icon: `warning`,
                                    buttons: {
                                          button1: " Certificación de 1 Periodo",
                                          button2: "Certificación 2 Periodos"

                                    },
                              })
                                    .then((value) => {

                                          switch (value) {
                                                case "button1":
                                                      departaments('DepartamentCan1')
                                                      $("#cancelacionEmpleado1").modal();
                                                      break;
                                                case "button2":
                                                      departaments('DepartamentCan2')
                                                      $("#cancelacionEmpleado2").modal();
                                                      break;
                                          }

                                    });
                              break;

                        //Cancelación Empleado Seguridad
                        case '3':
                              //Selección Tipo de Cancelación
                              swal({
                                    title: `Tipo de Cancelación Empleado Seguridad`,
                                    icon: `warning`,
                                    buttons: {
                                          button1: " Certificación de 1 Periodo",
                                          button2: "Certificación 2 Periodos"

                                    },
                              })
                                    .then((value) => {

                                          switch (value) {
                                                case "button1":
                                                      $("#cancelacionEmpleadoSeg1").modal();
                                                      break;
                                                case "button2":
                                                      $("#cancelacionEmpleadoSeg2").modal();
                                                      break;
                                          }

                                    });
                              break;

                        //Certificado Remitido a la Firma del Director
                        case '4':
                              //Selección Tipo de Certificado
                              swal({
                                    title: `Tipo de Certificado Remitido a la Firma del Director`,
                                    icon: `warning`,
                                    buttons: {
                                          button1: " Certificación de 1 Periodo",
                                          button2: "Certificación 2 Periodos"

                                    },
                              })
                                    .then((value) => {

                                          switch (value) {
                                                case "button1":
                                                      departaments('DepartamentDir1')
                                                      $("#certificadodirector1").modal();
                                                      break;
                                                case "button2":
                                                      departaments('DepartamentDir2')
                                                      $("#certificadodirector2").modal();
                                                      break;
                                          }

                                    });
                              break;
                  }
            });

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

            function departaments(Id) {
                  var select = document.getElementById(Id);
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

            function divisionDate1(AdmissionDate, DepartureDate) {

                  var elem = AdmissionDate.split('-')
                  dayAdmissionDate = elem[2]
                  monthAdmissionDate = elem[1]
                  yearAdmissionDate = elem[0]
                  monthAdmissionDate = months[monthAdmissionDate - 1]

                  var elem1 = DepartureDate.split('-')
                  dayDepartureDate = elem1[2]
                  monthDepartureDate = elem1[1]
                  yearDepartureDate = elem1[0]
                  monthDepartureDate = months[monthDepartureDate - 1]

                  return `el ${dayAdmissionDate} de ${monthAdmissionDate} del año ${yearAdmissionDate} hasta el ${dayDepartureDate} de ${monthDepartureDate} del año ${yearDepartureDate},`
            }

            function divisionDate2(AdmissionDate, DepartureDate, AdmissionDate2, DepartureDate2) {

                  var elem = AdmissionDate.split('-')
                  dayAdmissionDate = elem[2]
                  monthAdmissionDate = elem[1]
                  yearAdmissionDate = elem[0]
                  monthAdmissionDate = months[monthAdmissionDate - 1]

                  var elem1 = DepartureDate.split('-')
                  dayDepartureDate = elem1[2]
                  monthDepartureDate = elem1[1]
                  yearDepartureDate = elem1[0]
                  monthDepartureDate = months[monthDepartureDate - 1]

                  var elem2 = AdmissionDate2.split('-')
                  dayAdmissionDate2 = elem2[2]
                  monthAdmissionDate2 = elem2[1]
                  yearAdmissionDate2 = elem2[0]
                  monthAdmissionDate2 = months[monthAdmissionDate2 - 1]

                  var elem3 = DepartureDate2.split('-')
                  dayDepartureDate2 = elem3[2]
                  monthDepartureDate2 = elem3[1]
                  yearDepartureDate2 = elem3[0]
                  monthDepartureDate2 = months[monthDepartureDate2 - 1]

                  return `el ${dayAdmissionDate} de ${monthAdmissionDate} del año ${yearAdmissionDate} hasta el ${dayDepartureDate} de ${monthDepartureDate} del año ${yearDepartureDate} desde el ${dayAdmissionDate2} de ${monthAdmissionDate2} del año ${yearAdmissionDate2} hasta el ${dayDepartureDate2} de ${monthDepartureDate2} del año ${yearDepartureDate2},`
            }
            break;
}