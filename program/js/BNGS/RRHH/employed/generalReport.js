switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Seguridad
            security()

            
            //Informacion de los Empleados
            function GetAll() {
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
                                                      { data: 'state' },
                                                      { data: 'identityCard' },
                                                      { data: 'typeEmployed' },
                                                      { data: 'typePaysheet' },
                                                      { data: 'name' },
                                                      { data: 'position' },
                                                      { data: 'actualPosition' },
                                                      { data: 'departament' },
                                                      { data: 'admissionDate' },
                                                      { data: 'departureDate' },
                                                      { data: 'admissionDate2' },
                                                      { data: 'departureDate2' },
                                                      { data: 'salary' },
                                                      { data: 'afp' },
                                                      { data: 'ars' },
                                                      { data: 'bloodType' },
                                                      { data: 'civilStatus' },
                                                      { data: 'dateOfBirth' },
                                                      { data: 'city' },
                                                      { data: 'children' },
                                                ],
                                                aLengthMenu: [[-1], ['Todo']],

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

                                          //Visible e Invisible al clickear
                                          $('button.toggle-vis').on('click', function (e) {
                                                e.preventDefault();

                                                // Get the column API object
                                                var column = table.column($(this).attr('data-column'));

                                                // Toggle the visibility
                                                column.visible(!column.visible());
                                          });

                                          // Al hace click en la fila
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

            /* Generar PDF */
            function generate() {
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Times-Roman");
                  var pageHeight = 0;
                  pageHeight = doc.internal.pageSize.height;
                  specialElementHandlers = {
                        '#bypassme': function (element, renderer) {
                              return true
                        }
                  };
                  margins = {
                        top: 150,
                        bottom: 60,
                        left: 40,
                        right: 40,
                        width: 600
                  };
                  var y = 20;
                  doc.setLineWidth(2);
                  doc.text(310, y = y + 30, "Listado de Empleados ");
                  doc.setFont("Times-Roman");
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        styles: { fontSize: 5 },
                        theme: 'grid',
                        styles: {
                              minCellHeight: 20
                        }
                  })
                  doc.save('Listado de Empleados.pdf');
            }

            break;
}


