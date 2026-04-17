switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()
             departaments();

            //Id para Edición Código
            var Id = 0;

            /* Listado de Informonth */
            function GetAllReport() {
                  //Request Get Datatable
                  axios.get(`${url}/Report/GetAll`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    /* $('#table thead tr')
                                          .clone(true)
                                          .addClass('filters')
                                          .appendTo('#table thead'); */

                                    var table = $('#table').DataTable({
                                        
                                          fixedHeader: true,
                                          initComplete: function () {
                                                var api = this.api();

                                                // For each column
                                                api
                                                      .columns()
                                                      .eq(0)
                                                      .each(function (colIdx) {
                                                            // Set the header cell to contain the input element
                                                            var cell = $('.filters th').eq(
                                                                  $(api.column(colIdx).header()).index()
                                                            );
                                                            var title = $(cell).text();
                                                            $(cell).html('<input type="text" placeholder="Buscar por ' + title + '" />');

                                                            // On every keypress in this input
                                                            $(
                                                                  'input',
                                                                  $('.filters th').eq($(api.column(colIdx).header()).index())
                                                            )
                                                                  .off('keyup change')
                                                                  .on('change', function (e) {
                                                                        // Get the search value
                                                                        $(this).attr('title', $(this).val());
                                                                        var regexr = '({search})'; //$(this).parents('th').find('select').val();

                                                                        var cursorPosition = this.selectionStart;
                                                                        // Search the column for that value
                                                                        api
                                                                              .column(colIdx)
                                                                              .search(
                                                                                    this.value != ''
                                                                                          ? regexr.replace('{search}', '(((' + this.value + ')))')
                                                                                          : '',
                                                                                    this.value != '',
                                                                                    this.value == ''
                                                                              )
                                                                              .draw();
                                                                  })
                                                                  .on('keyup', function (e) {
                                                                        e.stopPropagation();

                                                                        $(this).trigger('change');
                                                                        $(this)
                                                                              .focus()[0]
                                                                              .setSelectionRange(cursorPosition, cursorPosition);
                                                                  });
                                                      });
                                          },

                                          //Agregando datos recibidos a aray data
                                          data: res.data,


                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'code' },
                                                { data: 'status' },
                                                { data: 'date' },
                                                { data: 'name' },
                                                { data: 'description' },
                                                { data: 'departament' },
                                                { data: 'job' },
                                                { data: 'nameReceive' },
                                                { data: 'observations' },
                                                { data: 'typeReport' },

                                          ],
                                          order: [],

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
                                          },
                                    })

                                    // Al hace click en la fila
                                    $('#table tbody').on('click', 'tr', function () {
                                          var data = table.row(this).data();

                                          //Dividir Date por Sección Día, month y Año
                                          var elem = data.date.split('-')
                                          day = elem[0]
                                          month = elem[1]
                                          year = elem[2]

                                          //Agregando valores a Inputs.
                                          document.getElementById("Date").value = `${year}-${month}-${day}`
                                          document.getElementById("Departament").value = data.departament
                                          document.getElementById("Name").value = data.name
                                          document.getElementById("Job").value = data.job
                                          document.getElementById("Description").value = data.description
                                          document.getElementById("Observations").value = data.observations
                                          document.getElementById("TypeReport").value = data.typeReport
                                          document.getElementById("NameReceive").value = data.nameReceive
                                          document.getElementById("code").value = data.code
                                          document.getElementById("status").value = data.status
                                          Id = data.id

                                          //Mensaje Emergente de Datos Seleccionados
                                          swal({
                                                title: `El Informe ${data.name} seleccionado`,
                                                text: 'Informe Seleccionado Correctamente',
                                                icon: `success`,
                                                buttons: false,
                                                timer: 2000

                                          })

                                          //Inicio de la Pagina
                                          window.scrollTo(0, 0)

                                          //Actualizar Selects del Codigo
                                          $('#Departament').selectpicker('refresh');
                                          $('#TypeReport').selectpicker('refresh');

                                          //Cambiar Botón Guardar por Editar
                                          document.getElementById("add").innerText = 'Editar'
                                    });

                              }
                        })
                        .catch(function (error) {

                              //En caso de Error
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

                                   const fileInput = document.getElementById('fileInput');
                                     const preview = document.getElementById('preview');

                        fileInput.addEventListener('change', () => {
                        preview.innerHTML = ''; // limpiar previsualización
                        const file = fileInput.files[0];
                        if (!file) return;

                        const fileType = file.type;
                        const fileURL = URL.createObjectURL(file);

                        // Contenedor del elemento
                        const container = document.createElement('div');
                        container.style.display = 'flex';
                        container.style.alignItems = 'center';
                        container.style.gap = '10px';
                        container.style.marginTop = '10px';

                        // Previsualización
                        if (fileType.startsWith('image/')) {
                              const img = document.createElement('img');
                              img.src = fileURL;
                              img.style.maxWidth = '200px';
                              img.style.maxHeight = '200px';
                              container.appendChild(img);
                        } else {
                              const icon = document.createElement('span');
                              icon.textContent = '📄';
                              icon.style.fontSize = '32px';
                              container.appendChild(icon);
                        }

                        // Nombre del archivo
                        const name = document.createElement('span');
                        name.textContent = file.name;
                        name.style.flex = '1';
                        container.appendChild(name);

                        // Botón descargar
                        const downloadBtn = document.createElement('a');
                        downloadBtn.href = fileURL;
                        downloadBtn.download = file.name;
                        downloadBtn.textContent = '⬇️ Descargar';
                        downloadBtn.style.cursor = 'pointer';
                        container.appendChild(downloadBtn);

                        // Botón eliminar
                        const deleteBtn = document.createElement('button');
                        deleteBtn.textContent = '❌';
                        deleteBtn.style.cursor = 'pointer';
                        deleteBtn.addEventListener('click', () => {
                              preview.innerHTML = '';
                              fileInput.value = ''; // limpiar input
                              URL.revokeObjectURL(fileURL); // liberar memoria
                        });
                        container.appendChild(deleteBtn);

                        preview.appendChild(container);
                        });



            /* Generar PDF */
            function generate() {

                  //Inicio Generar PDF
                  var doc = new jsPDF('l', 'pt', 'letter');
                  doc.setFont("Timonth-Roman");
                  var htmlstring = '';
                  var tempVarToCheckPageHeight = 0;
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
                  doc.text(310, y = y + 30, "Listado de Expedientes ");

                  //Generar Tabla por Html
                  doc.autoTable({
                        html: '#table',
                        startY: 70,
                        styles: { font: "Timonth-Roman" },
                        theme: 'grid',
                        columnStyles: {
                              0: {
                                    cellWidth: 80,
                              },
                              1: {
                                    cellWidth: 200,
                              },
                              2: {
                                    cellWidth: 100,
                              },
                              3: {
                                    cellWidth: 70,
                              },
                              4: {
                                    cellWidth: 50,
                              },
                              5: {
                                    cellWidth: 70,
                              },
                              6: {
                                    cellWidth: 90,
                              },
                              7: {
                                    cellWidth: 60,
                              },
                        },
                        styles: {
                              minCellHeight: 5
                        }
                  })
                  doc.save(`Listado de Expedientes.pdf`);
            }

            /* Limpiar todos los Inputs */
            function clean() {
                  document.getElementById("Date").value = ''
                  document.getElementById("Departament").value = ''
                  document.getElementById("Name").value = ''
                  document.getElementById("Job").value = ''
                  document.getElementById("Description").value = ''
                  document.getElementById("Observations").value = ''
                  document.getElementById("TypeReport").value = ''
                  document.getElementById("status").value = ''
                  document.getElementById("code").value = ''
                  document.getElementById("NameReceive").value = ''
                  preview.innerHTML = '';
                  fileInput.value = ''; 
                  $('#Departament').selectpicker('refresh');
                  $('#TypeReport').selectpicker('refresh');
                  Id = 0
                  document.getElementById("add").innerText = 'Guardar'
            }

            /* Crear Registro de Informe*/
            function create() {

                  //Espere unos segundos
                  waiting()

                  //Valores de los Inputs
                  var DateG = document.getElementById("Date").value;
                  var Departament = document.getElementById("Departament").value;
                  var Name = document.getElementById("Name").value;
                  var Job = document.getElementById("Job").value;
                  var Description = document.getElementById("Description").value;
                  var Observations = document.getElementById("Observations").value;
                  var NameReceive = document.getElementById("NameReceive").value;
                  var TypeReport = document.getElementById("TypeReport").value;
                  var RealDate = new Date(document.getElementById("Date").value).toISOString();
                  var status = document.getElementById("status").value;

                  /* Ordenando Date en Español */
                  var elem = DateG.split('-')
                  day = elem[2]
                  month = elem[1]
                  year = elem[0]

                  DateG = `${day}-${month}-${year}`

                  if (DateG == '' || DateG == undefined || DateG == null || DateG == "undefined-undefined-") {
                        //Alerta de Guardar
                        swal({
                              title: "Valor Fecha Nulo",
                              text: "El Campo Fecha es un valor obligatorio",
                              icon: "warning",
                        });

                  } else {
                        /* Crear Usuario */
                        switch (Id, true) {
                              case Id == null || Id == 0:

                              const Informe = new FormData();
                              Informe.append("Date", DateG);
                              Informe.append("RealDate", RealDate);
                              Informe.append("Name", Name);
                              Informe.append("Job", Job);
                              Informe.append("Description", Description);
                              Informe.append("Departament", Departament);
                              Informe.append("Observations", Observations);
                              Informe.append("NameReceive", NameReceive);
                              Informe.append("TypeReport", TypeReport);
                              Informe.append("Status", status);
                              // Aquí agregamos el archivo
                              Informe.append("File", fileInput.files[0]); 


                                    /* Crear Usuario */
                                    axios.post(`${url}/Report/Post`,Informe, {
                                         headers: {
                                    "Content-Type": "multipart/form-data"
                                    }
                                    }).then(function (response) {
                                          var ReportID = response.data

                                          /* Post del Monitoreo */
                                          axios.post(`${url}/Tracking/Post`, {
                                                ReportID: ReportID,
                                                Date: DateG,
                                                Name: Name,
                                                Job: Job,
                                                User: localStorage.getItem('User'),
                                                DateUser: new Date(),
                                                Description: Description,
                                                Departament: Departament,
                                                Observations: Observations,
                                                NameReceive: NameReceive,
                                                TypeReport: TypeReport
                                          }).then(function (response) {

                                                //Refrescar Tabla
                                                refreshTable('table', `${url}/Report/GetAll`)

                                                //Alerta de Guardar
                                                swal({
                                                      title: "Informe Guardado",
                                                      text: "El Informe ha sido Guardado exitosamente",
                                                      icon: "success",
                                                      buttons: false,
                                                      timer: 2000
                                                });

                                                //Function clean
                                                clean()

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
                                    break;

                              /* Editar Registro */
                              case Id != null || Id != 0:

                                    axios.put(`${url}/Report/Put/${Id}`, {
                                          ID: Id,
                                          Date: DateG,
                                          RealDate: RealDate,
                                          Name: Name,
                                          Job: Job,
                                          Description: Description,
                                          Departament: Departament,
                                          Observations: Observations,
                                          NameReceive: NameReceive,
                                          TypeReport: TypeReport
                                    }).then(function (response) {

                                          /* Post del Monitoreo */
                                          axios.post(`${url}/Tracking/Post`, {
                                                ReportID: Id,
                                                Date: DateG,
                                                Name: Name,
                                                Job: Job,
                                                User: localStorage.getItem('User'),
                                                DateUser: new Date(),
                                                Description: Description,
                                                Departament: Departament,
                                                Observations: Observations,
                                                NameReceive: NameReceive,
                                                TypeReport: TypeReport

                                          }).then(function (response) {

                                                //Refrescar Tabla
                                                refreshTable('table', `${url}/Report/GetAll`)

                                                //Alerta de Guardado
                                                swal({
                                                      title: "Informe Editado",
                                                      text: "El Informe ha sido Editado exitosamente",
                                                      icon: "success",
                                                      buttons: false,
                                                      timer: 2000
                                                });

                                                //Function clean
                                                clean()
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
                                    break;

                        }
                  }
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

            // waiting unos segundos 
            function waiting() {
                  swal({
                        title: "Espere unos segundos..",
                        text: "No presione nada",
                        icon: "warning",
                        buttons: false
                  });
            }

            break;
}