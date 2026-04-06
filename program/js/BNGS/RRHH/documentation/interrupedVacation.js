switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Seguridad
            security()
            
            var Name;
            var AdmissionDate;
            var Position;
            var Departament;
            var Salary;
            var IdentityCard;
            var EmployedID = 0;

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

            //Historial de Vacaciones
            function Tracking(Id) {
                  debugger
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

            /* Abrir Modal*/
            function generate() {
                  /* Get de Dias Pendientes y Periodo */
                  axios.get(`${url}/Vacations/VacationInterruped/${document.getElementById('PeriodAlert').value}/${EmployedID}/${document.getElementById('RemainingDays').value}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              $('#period').modal('hide');
                              swal({
                                    title: `Los Días Restantes agregados`,
                                    text: `Modificación realizada satisfactoriamente`,
                                    icon: `success`,
                                    buttons: false,
                                    timer: 1000
                              })

                        })
                        /* No existe Crea nuevamente */
                        .catch(function (error) {
                              $('#period').modal();
                              swal({
                                    title: `Verifique los datos `,
                                    text: `Días Interrumpidos no puede ser mayor a los Días Disponibles, Verifique el Periodo`,
                                    icon: `error`,
                              })
                        });

            }
            break;
}