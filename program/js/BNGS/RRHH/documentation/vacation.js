switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Seguridad
            security()

            //Arrays de Letras Meses y Dias
            var months = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
            var days = [
                  "UNO", "DOS", "TRES", "CUATRO", "CINCO", "SEIS", "SIETE", "OCHO", "NUEVE", "DIEZ",
                  "ONCE", "DOCE", "TRECE", "CATORCE", "QUINCE", "DIECISEIS", "DIECISIETE", "DIECIOCHO", "DIECINUEVE", "VEINTE",
                  "VEINTIUNO", "VEINTIDOS", "VEINTITRES", "VEINTICUATRO", "VEINTICINCO", "VEINTISEIS", "VEINTISIETE", "VEINTIOCHO", "VEINTINUEVE", "TREINTA", "TREINTA Y UNO"
            ]

            // Variables Globales
            var Name;
            var AdmissionDate;
            var Position;
            var Departament;
            var Salary;
            var IdentityCard;
            var EmployedID = 0;
            var Initial
            const dateActual = new Date()
            var dayActual
            var monthActual
            var day
            var month
            var year
            initials()
            dateActualF()

            //Valores de Fecha y Valores importantes
            var Initiation = document.getElementById('Initiation').value
            var Finalization = document.getElementById('Finalization').value
            var Reintegrate = document.getElementById('Reintegrate').value
            var FinaRe
            var DatePeriod = new Date()
            var Calculate = DatePeriod.getFullYear() - 1
            var Period = document.getElementById('Period').value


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
                                                      defaultContent: "<div style=\"text-align: center\"><button data-toggle=\"tooltip\" title=\"Detalles\"  data-placement=\"top\" id=\"details\"  class=\"btn btn-outline-primary\"> Detalles</button><button data-toggle=\"tooltip\" title=\"Historial\"  data-placement=\"top\" id=\"trackingButton\"  class=\"btn btn-outline-danger\"> Historial</button></div>"
                                                },
                                                { data: 'identityCard' },
                                                { data: 'name' },
                                                { data: 'position' },
                                                { data: 'departament' }
                                          ],
                                          aLengthMenu: [[25, 50, 100], [25, 50, 100]],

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
                                          if (data.admissionDate == null || data.admissionDate == '') {
                                                swal({
                                                      title: `Usuario sin fecha de Ingreso`,
                                                      text: `No puede continuar el proceso si el usuario no posee fecha de Ingreso`,
                                                      icon: `error`
                                                })
                                          } else {
                                                document.getElementById('PendingDay').readOnly = false
                                                // Request
                                                Name = data.name
                                                Position = data.position
                                                Departament = data.departament
                                                IdentityCard = data.identityCard
                                                AdmissionDate = data.admissionDate
                                                EmployedID = data.id

                                                //Dividiendo datos fecha de Ingreso 
                                                var elem = data.admissionDate.split('/')
                                                day = elem[0]
                                                month = elem[1]
                                                year = elem[2]
                                                $('#period').modal();
                                          }

                                          e.stopPropagation()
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
                                                Tracking(data.id)
                                                $('#tracking').modal();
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

            /* Abrir Modal*/
            function startProcess() {

                  swal({
                        title: "Espere unos segundos",
                        icon: "warning",
                        timer: 10000,
                        buttons: false
                  });

                  /* Limpia Los Inputs */
                  clean()
                  Period = document.getElementById('PeriodAlert').value

                  switch (Period, true) {

                        /* Si esta Vacío */
                        case Period == '':
                              swal({
                                    title: `Campo Vacío`,
                                    text: `Debe llenar el Campo Period para continuar`,
                                    icon: `error`,
                                    buttons: false,
                                    timer: 1000
                              })
                              break;
                        default:
                              //Ocultar Modal Period
                              $('#period').modal('hide');

                              /* Get de Dias Pendientes y Period */
                              axios.get(`${url}/Vacations/GetPendingDay/${Period}/${EmployedID}`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {
                                          var data = res.data
                                          PendingDay = data.pendingDay
                                          PendingDayJ = document.getElementById('PendingDay')
                                          PendingDayJ.value = data.pendingDay
                                          PeriodValue = data.period

                                          /* Confirmacion de Period y Dias Pendientes del Uusario */
                                          if (data.period != Period && PendingDay == 0) {
                                                $("#vacation").modal();
                                                PendingDayJ.readOnly = false
                                                PendingDayJ.value = ''
                                                PeriodValue = Period
                                          }

                                          else if (PendingDay == 0 && PeriodValue == Period) {
                                                swal({
                                                      title: `Empleado ${Name}`,
                                                      text: `Tomó las Vacaciones de este Period`,
                                                      icon: `warning`,
                                                })
                                          }

                                          else if (PendingDay != 0 && PeriodValue != Period) {
                                                $("#vacation").modal();
                                                PendingDayRead.readOnly = false
                                                swal({
                                                      title: `Empleado ${Name}`,
                                                      text: `No tomó ${PendingDay} días de Vacaciones correspondientes al Period ${PeriodValue}`,
                                                      icon: `warning`,
                                                })
                                          }
                                          else {
                                                PendingDayRead = true
                                                document.getElementById('Period').value = Period
                                                $("#vacation").modal();
                                          }
                                    })
                                    /* No existe Crea nuevamente */
                                    .catch(function (error) {
                                          $("#vacation").modal();
                                          document.getElementById('Period').value = Period
                                    });
                              break;
                  }
            }

            /* Modal de Vacaciones */
            function preview() {
                  
                  swal({
                        title: "Espere unos segundos",
                        icon: "warning",
                        timer: 5000,
                        buttons: false
                  });

                  /* Ocultar Modal */
                  $('#preview').modal('hide');

                  /* ID Html */
                  Initiation = document.getElementById('Initiation').value
                  Finalization = document.getElementById('Finalization').value
                  Reintegrate = document.getElementById('Reintegrate').value
                  Days = + document.getElementById('Days').value
                  Superior = document.getElementById('Superior').value.toUpperCase();
                  Period = document.getElementById('Period').value
                  PendingDay = + document.getElementById('PendingDay').value
                  document.getElementById('Days1').value = PendingDay - Days

                  /* Switch confirmacion de Campos y Apertura de Vista */
                  switch (true) {

                        case Initiation == '' || PendingDay == '' || Superior == '' || Period == '' || Days == '':
                              swal({
                                    title: `Campos Vacíos`,
                                    text: `Todos los Campos deben estar completos`,
                                    icon: `warning`,
                              })
                              break;

                        case document.getElementById('Days1').value < 0:
                              swal({
                                    title: `Cantidad de Días Vacaciones`,
                                    text: `La Cantidad de Dias seleccionados es mayor a la cantidad disponible`,
                                    icon: `error`,
                              })
                              break;

                        case PendingDay > 30:
                              swal({
                                    title: `Cantidad de Días No Permitido`,
                                    text: `La Cantidad de Dias Pendientes agregados al Sistema no es valida`,
                                    icon: `error`,
                              })
                              break;

                        default:
                              //Post de Vcaciones
                              axios.post(`${url}/Vacations/CalculateVacation`, {
                                    EmployedID: EmployedID,
                                    Name: Name,
                                    Departament: Departament,
                                    Superior: Superior,
                                    Period: Period,
                                    Finalization: Initiation,
                                    Initiation: Initiation,
                                    Reintegrate: Initiation,
                                    PendingDay: PendingDay,
                                    Days: Days,
                              }).then(function (data) {
                                    swal({
                                          title: "Informaciones Cargadas",
                                          icon: "success",
                                          timer: 3000,
                                          buttons: false
                                    });
                                    
                                    $('#vacation').modal();

                                    /* Añadiendo valores a Nuevo Modal */
                                    Finalization = data.data.finalization.replace("T00:00:00", "")
                                    Reintegrate = data.data.reintegrate.replace("T00:00:00", "")
                                    document.getElementById('Finalization1').value = Finalization
                                    document.getElementById('Initiation1').value = Initiation
                                    document.getElementById('Reintegrate1').value = Reintegrate
                                    document.getElementById('PendingDays1').value = PendingDay - Days
                                    document.getElementById('Superior1').value = Superior
                                    document.getElementById('Period1').value = Period
                                    document.getElementById('Days1').value = Days

                                    $('#vacation').modal('hide');
                                    $('#preview').modal();

                              })
                                    .catch(function (error) {

                                          swal({
                                                title: "Espere unos segundos",
                                                icon: "warning",
                                                timer: 10000,
                                                buttons: false
                                          });

                                          preview()
                                    });
                              break;
                  }


            }

            /* Modal de Vista */
            function save() {

                  swal({
                        title: "Espere unos segundos",
                        icon: "warning",
                        timer: 5000,
                        buttons: false
                  });
                  /* Ocultar Modal */
                  $('#preview').modal('hide');

                  /* Confirmación de Acción */
                  swal({
                        title: `¿ Seguro desea generar las Vacaciones de ${Name}?`,
                        text: `Quedan ${document.getElementById('PendingDays1').value} de Vacaciones`,
                        icon: `warning`,
                        buttons: {
                              cancel: "Cancelar",
                              Ok: true

                        },
                  })
                        .then((value) => {
                              switch (value) {
                                    case "Ok":
                                          /* Valores Numericos*/
                                          PendingDay = + document.getElementById('PendingDays1').value
                                          Days = + document.getElementById('Days1').value

                                          /* Get Nombre del Usuario */
                                          axios.get(`${url}/Register/GetName/${localStorage.getItem('User')}`, {
                                          })
                                                .then(function (res) {
                                                      if (res.status == 200) {

                                                            /* Post Guardar Vacaciones */
                                                            axios.post(`${url}/Vacations/Post`, {
                                                                  ID: 0,
                                                                  EmployedID: EmployedID,
                                                                  Name: Name,
                                                                  Departament: Departament,
                                                                  Superior: document.getElementById('Superior1').value,
                                                                  Period: document.getElementById('Period1').value,
                                                                  Finalization: document.getElementById('Finalization1').value,
                                                                  Initiation: document.getElementById('Initiation1').value,
                                                                  Reintegrate: document.getElementById('Reintegrate1').value,
                                                                  PendingDay: PendingDay,
                                                                  Days: Days,
                                                                  User: localStorage.getItem('User'),
                                                                  NameUser: res.data,
                                                                  DateUser: new Date()
                                                            }).then(function (response) {
                                                                  //Nombre del Superior
                                                                  var Superior = document.getElementById('Superior1').value.toUpperCase();

                                                                  //Dividiendo datos fecha de Ingreso 
                                                                  var elem = AdmissionDate.split('/')
                                                                  yearAdmission = elem[2]
                                                                  var result = dateActual.getFullYear() - yearAdmission
                                                                  var InitialPeriod = ''
                                                                  var DaysPeriod = ''

                                                                  if (result > 0 && result <= 5) {
                                                                        InitialPeriod = 'UN (01) AÑO HASTA CINCO (5) AÑOS'
                                                                        DaysPeriod = 'QUINCE(15) DÍAS'
                                                                  }
                                                                  else if (result > 5 && result <= 10) {
                                                                        InitialPeriod = 'CINCO (5) AÑOS HASTA DIEZ (10) AÑOS'
                                                                        DaysPeriod = 'VEINTE (20) DÍAS'
                                                                  }
                                                                  else if (result > 10 && result <= 15) {
                                                                        InitialPeriod = 'DIEZ (10) AÑOS HASTA QUINCE (15) AÑOS'
                                                                        DaysPeriod = 'VEINTICINCO (25) DÍAS'
                                                                  }
                                                                  else if (result > 15) {
                                                                        InitialPeriod = 'QUINCE (15) AÑOS '
                                                                        DaysPeriod = 'TREINTA (30) DÍAS'
                                                                  }

                                                                  //Generador de PDF
                                                                  var doc = new jsPDF("p", "mm", "a4");
                                                                  var anterior = new Date().getFullYear() + 1
                                                                  console.log(imgData)

                                                                  //Imagen de Escudo Dominicano

                                                                  doc.addImage(imgData, 'JPEG', 15, 30, 15, 15);
                                                                  var Calculate = days[document.getElementById('Days1').value - 1]

                                                                  /* doc.addFont('ArialMS', 'Arial', 'normal');
                                                                  doc.setFont('Arial'); */
                                                                  doc.setLineWidth(0.5);

                                                                  doc.setFont("Times-Roman");
                                                                  doc.setFontSize(12);
                                                                  //Primera Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(45, 40, "MINISTERIO DE HACIENDA")
                                                                  doc.text(130, 40, "ACCIÓN DE PERSONAL")


                                                                  doc.setFontSize(8);
                                                                  // Segunda Linea
                                                                  doc.text(12, 55, "1. INSTITUCIÓN: ")
                                                                  doc.text(115, 55, "2. FECHA: ")
                                                                  doc.text(145, 55, "3. FECHA DE EFECTIVIDAD: ")

                                                                  doc.setFontType('normal')
                                                                  doc.text(37, 55, "DIRECCIÓN GENERAL DE BIENES NACIONALES (DGBN) ")
                                                                  doc.text(130, 55, dayActual + '/' + monthActual + '/' + new Date().getFullYear())

                                                                  //Tercera Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(12, 63, "DATOS GENERALES: ")

                                                                  doc.text(12, 70, "4. NOMBRE (S) Y APELLIDO (S) DEL EMPLEADO: ")
                                                                  doc.text(145, 70, "5. NO. DE IDENTIFICACIÓN: ")

                                                                  doc.setFontType('normal')
                                                                  doc.text(15, 73, Name)
                                                                  doc.text(175, 73, IdentityCard)

                                                                  //Cuarta Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(12, 81, "6. CARGO QUE DESEMPEÑA: ")
                                                                  doc.text(145, 81, "7. FECHA DE INGRESO: ")

                                                                  doc.setFontType('normal')
                                                                  doc.text(52, 81, Position)
                                                                  doc.text(178, 81, AdmissionDate)

                                                                  //Quinta Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(12, 91, "8. SUPERIOR INMEDIATO: ")

                                                                  doc.setFontType('normal')
                                                                  doc.text(50, 91, Superior)

                                                                  //Sexta Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(12, 101, "9. UNIDAD DE TRABAJO: ")
                                                                  doc.text(145, 101, "10. LUGAR DE TRABAJO: ")

                                                                  doc.setFontType('normal')
                                                                  doc.text(47, 101, Departament)
                                                                  doc.text(180, 101, 'IDEM. 10')

                                                                  //Septima Linea
                                                                  doc.setFontType('bold')

                                                                  doc.text(80, 110, "B. NATURALEZA DE LA ACCIÓN")

                                                                  doc.text(12, 120, "11. DESIGNACIONES")
                                                                  doc.text(47, 120, "12. CAMBIOS")

                                                                  doc.text(75, 118, "13. VACACIONES Y ")
                                                                  doc.text(82, 122, "LICENCIAS")

                                                                  doc.text(109, 120, "14. DISCIPLINA")

                                                                  doc.text(143, 118, "15. SEPARACIÓN")
                                                                  doc.text(146, 122, "DEL SERVICIO")

                                                                  doc.text(179, 118, "16. OTRAS ")
                                                                  doc.text(179, 122, "ACCIONES")

                                                                  doc.text(12, 223, "17. ELABORADO POR:")

                                                                  doc.text(80, 223, "18. DOCUMENTOS ANEXADOS:")

                                                                  doc.text(146, 223, "19. FIRMA DEL SUPERIOR INMEDIATO:")
                                                                  doc.text(146, 226, "DEL EMPLEADO")

                                                                  doc.setFontSize(7);

                                                                  doc.text(12, 241, "20. FIRMA DE DIRECTOR DE RECURSOS HUMANOS:")


                                                                  doc.setFontSize(8);
                                                                  doc.text(80, 241, "20. FIRMA DEL DIRECTOR GENERAL:")
                                                                  doc.text(146, 241, "21. RECIBIDO POR:")

                                                                  doc.setFontType('normal')

                                                                  doc.rect(11, 126, 2, 2);
                                                                  doc.rect(11, 131, 2, 2);
                                                                  doc.rect(11, 136, 2, 2);
                                                                  doc.rect(11, 141, 2, 2);
                                                                  doc.rect(11, 146, 2, 2);

                                                                  doc.setFontSize(11);
                                                                  doc.text(48, 230, `${Initial}`)
                                                                  doc.setFontSize(8);
                                                                  doc.text(14, 128, "Nombram. Ordinario")
                                                                  doc.text(14, 133, "Nombram. Nominal")
                                                                  doc.text(14, 138, "Por Contrato")
                                                                  doc.text(14, 143, "Suplencia o interino")
                                                                  doc.text(14, 148, "Período Probatorio")

                                                                  doc.rect(42, 126, 2, 2);
                                                                  doc.rect(42, 131, 2, 2);
                                                                  doc.rect(42, 136, 2, 2);
                                                                  doc.rect(42, 141, 2, 2);
                                                                  doc.rect(42, 146, 2, 2);

                                                                  doc.text(45, 128, "Ascenso")
                                                                  doc.text(45, 133, "Reclasificación")
                                                                  doc.text(45, 138, "Aumento de Salario")
                                                                  doc.text(45, 143, "Traslado")
                                                                  doc.text(45, 148, "Reintegro")


                                                                  doc.setFontType('bold')
                                                                  doc.text(75, 128, "X Vacaciones")
                                                                  doc.text(75, 137, "Licencias")

                                                                  doc.setFontType('normal')

                                                                  //doc.rect(75, 126, 2, 2);
                                                                  doc.rect(78, 141, 2, 2);
                                                                  doc.rect(78, 146, 2, 2);
                                                                  doc.rect(78, 151, 2, 2);
                                                                  doc.rect(78, 156, 2, 2);
                                                                  doc.rect(78, 161, 2, 2);
                                                                  doc.rect(78, 166, 2, 2);
                                                                  doc.rect(75, 171, 2, 2);

                                                                  doc.text(81, 143, "Con Salario")
                                                                  doc.text(81, 148, "Sin Salario")
                                                                  doc.text(81, 153, "Por Enfermedad")
                                                                  doc.text(81, 158, "Por Maternidad")
                                                                  doc.text(81, 163, "Para Estudios")
                                                                  doc.text(81, 168, "Especial")
                                                                  doc.text(78, 173, "Permiso p/Estudios")

                                                                  doc.rect(105, 126, 2, 2);
                                                                  doc.rect(105, 131, 2, 2);
                                                                  doc.rect(105, 136, 2, 2);

                                                                  doc.text(108, 128, "Descuento")
                                                                  doc.text(108, 133, "Amonestación Escrita")
                                                                  doc.text(108, 138, "Suspensión Transitoria")

                                                                  doc.rect(138, 126, 2, 2);
                                                                  doc.rect(138, 131, 2, 2);
                                                                  doc.rect(138, 136, 2, 2);
                                                                  doc.rect(138, 141, 2, 2);
                                                                  doc.rect(138, 146, 2, 2);
                                                                  doc.rect(138, 151, 2, 2);
                                                                  doc.rect(138, 156, 2, 2);
                                                                  doc.rect(138, 161, 2, 2);

                                                                  doc.text(141, 128, "Renuncia")
                                                                  doc.text(141, 133, "Jubilación")
                                                                  doc.text(141, 138, "Terminación de Contrato")
                                                                  doc.text(141, 143, "Supresión del Position")
                                                                  doc.text(141, 148, "Abandono del Position")
                                                                  doc.text(141, 153, "Destitución")
                                                                  doc.text(141, 158, "Fallecimiento")
                                                                  doc.text(141, 163, "Invalidez")

                                                                  doc.rect(171, 126, 2, 2);
                                                                  doc.rect(171, 131, 2, 2);
                                                                  doc.rect(171, 136, 2, 2);
                                                                  doc.rect(171, 146, 2, 2);
                                                                  doc.rect(171, 151, 2, 2);
                                                                  doc.rect(171, 156, 2, 2);
                                                                  doc.rect(171, 161, 2, 2);

                                                                  doc.text(174, 128, "Prestaciones Laborales")
                                                                  doc.text(174, 133, "Cambios en el Nombre")
                                                                  doc.text(174, 138, "Reconocimiento")
                                                                  doc.text(174, 148, "Para Estudios")
                                                                  doc.text(174, 153, "Por Matrimonio")
                                                                  doc.text(174, 158, "Fallecimiento Familiar")
                                                                  doc.text(174, 163, "Otras")

                                                                  doc.setFontType('bold')
                                                                  doc.text(171, 143, "Permisos:")

                                                                  doc.setFontType('normal')
                                                                  var elem = document.getElementById('Initiation1').value.split('-')
                                                                  startDay = elem[2]
                                                                  startMonth = elem[1]
                                                                  startMonth = months[startMonth - 1]

                                                                  var final = document.getElementById('Finalization1').value.split('-')
                                                                  finalYear = final[0]
                                                                  finalMonth = final[1]
                                                                  finalDay = final[2]
                                                                  finalMonth = months[finalMonth - 1]

                                                                  var reinte = document.getElementById('Reintegrate1').value.split('-')
                                                                  ReintegrateDay = reinte[2]
                                                                  ReintegrateMonth = reinte[1]

                                                                  ReintegrateMonth = months[ReintegrateMonth - 1]

                                                                  var lMargin = 40;
                                                                  var rMargin = 20;
                                                                  var pdfInMM = 220;
                                                                  var pageCenter = pdfInMM / 2;

                                                                  var paragraph = `CORTESMENTE, SE LE COMUNICA QUE ESTA DIRECCIÓN GENERAL HA DECIDIDO CONCEDERLE ${Calculate} (${document.getElementById('Days1').value}) DÍAS DE VACACIONES, CORRESPONDIENTES AL PERÍODO ${document.getElementById('Period1').value}, INICIANDO EL ${startDay} DE ${startMonth} HASTA EL ${finalDay} DE ${finalMonth} DEL AÑO ${finalYear}. REINTEGRANDOSE A SUS FUNCIONES EL DÍA ${ReintegrateDay} DE ${ReintegrateMonth} DEL MISMO AÑO, SEGÚN CARTEL DE VACACIONES.`;

                                                                  var lines = doc.splitTextToSize(paragraph, (pdfInMM - lMargin - rMargin));
                                                                  doc.text(lines, pageCenter / 4, 180);


                                                                  doc.fromHTML(`<p style="font-size:10px;"><b>NOTA: </b>SEGÚN EL <b> ART. 53 </b>DE LA LEY No.<b> 41-08</b> DE CARRERA CIVIL ADMINISTRATIVA, LOS SERVIDORES PÚBLICOS DE LA </p>`, 27, 190)
                                                                  doc.fromHTML(`<p style="font-size:10px;">ADMINISTRACIÓN DEL ESTADO DESPUÉS DE UN PERÍODO TRABAJADO DE MÁS DE <b><u>${InitialPeriod}</u></b></p>`, 27, 193)
                                                                  doc.fromHTML(`<p style="font-size:10px;">TENDRÁN DERECHO A <b><u>${DaysPeriod}</u></b> LABORABLES DE VACACIONES DENTRO DEL AÑO CALENDARIO CORRESPONDIENTE.</p>`, 27, 196)

                                                                  doc.setFontType('bold')
                                                                  doc.text(27, 210, "OBSERVACIÓN:")
                                                                  doc.setFontType('italic')
                                                                  doc.text(50, 210, "QUEDAN PENDIENTES ")
                                                                  doc.setFontType('italic')
                                                                  doc.fromHTML(`<i  style="font-size:11px;"> <b>${document.getElementById('PendingDays1').value}</b> DÍAS CORRESPONDIENTE AL PERÍODO ${document.getElementById('Period1').value}.</i>`, 79, 203.5)
                                                                  //CUADRADO EXTERNO 
                                                                  doc.rect(10, 25, 192, 193);

                                                                  // 1 - LA DEL MEDIO
                                                                  doc.line(120, 25, 120, 50);
                                                                  //1- LINEA RECTA
                                                                  doc.line(10, 50, 202, 50);


                                                                  //2- LINEA RECTA
                                                                  doc.line(10, 58, 202, 58);

                                                                  //3- LINEA RECTA
                                                                  doc.line(10, 65, 202, 65);
                                                                  //3- LA DEL MEDIO
                                                                  doc.line(113, 50, 113, 65);
                                                                  //3- LA DEL MEDIO
                                                                  doc.line(144, 50, 144, 105);

                                                                  //LINEA RECTA
                                                                  doc.line(10, 75, 202, 75);

                                                                  //4- LINEA RECTA
                                                                  doc.line(10, 86, 202, 85);

                                                                  //5- LINEA RECTA
                                                                  doc.line(10, 95, 202, 95);

                                                                  //6- LINEA RECTA
                                                                  doc.line(10, 105, 202, 105);

                                                                  //7- LINEA RECTA
                                                                  doc.line(10, 114, 202, 114);

                                                                  //8- LINEA RECTA
                                                                  doc.line(10, 124, 202, 124);
                                                                  //8- LA DEL MEDIO
                                                                  doc.line(41, 114, 41, 174);
                                                                  doc.line(72, 114, 72, 174);
                                                                  doc.line(104, 114, 104, 174);
                                                                  doc.line(137, 114, 137, 174);
                                                                  doc.line(170, 114, 170, 174);



                                                                  //9- LINEA RECTA
                                                                  doc.line(10, 174, 202, 174);

                                                                  //10- LINEA RECTA
                                                                  doc.line(10, 238, 202, 238);

                                                                  //11- LINEA RECTA
                                                                  doc.line(10, 260, 202, 260);

                                                                  doc.line(10, 218, 10, 260);
                                                                  doc.line(76, 218, 76, 260);
                                                                  doc.line(144, 218, 144, 260);
                                                                  doc.line(202, 218, 202, 260);

                                                                  doc.save('Vacaciones de ' + Name + '.pdf');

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
                                          break;
                                    default:
                                          break;
                              }

                        });

            }

            function before() {
                  $('#preview').modal('hide');
                  $('#vacation').modal();

            }

            //Historial de Vacaciones
            function Tracking(Id) {

                  //Request Get Datatable
                  axios.get(`${url}/Vacations/GetTracking/${+Id}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $('#tableTracking').DataTable({

                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'name' },
                                                { data: 'superior' },
                                                { data: 'period' },
                                                { data: 'initiation' },
                                                { data: 'finalization' },
                                                { data: 'reintegrate' },
                                                { data: 'days' },
                                                { data: 'pendingDay' },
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
                  monthActual = dateActual.getMonth() + 1
            }

            /* Limpiar Campos */
            function clean() {
                  document.getElementById('Finalization').value = ''
                  document.getElementById('PendingDay').value = ''
                  document.getElementById('Initiation').value = ''
                  document.getElementById('Reintegrate').value = ''
                  FinaRe = ''
                  document.getElementById('Days').value = ''
                  document.getElementById('Superior').value = ''
            }
            break;
}