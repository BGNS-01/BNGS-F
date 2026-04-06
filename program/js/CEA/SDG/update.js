switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            var Link = window.location.search
            Link = Link.replaceAll("?", "")
            var IDS = []
            var Code = 0
            var amount = 1;

            List("ProvinceID", "CEAProvince")
            UnitList("Unit", "CEAUnit")
            security()

            function Get() {
                  axios.get(`${url}/SDGRegister/SearchByID/${Link}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              HistoryList(res.data.id)
                              var dataRegister = res.data
                              Code = dataRegister.code
                              axios.get(`${url}/SDGEmailSend/GetAllByCode/${Code}`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {
                                          if (res.data == '') {

                                                document.getElementById('Last').innerHTML = ``
                                                document.getElementById("LastEmails").innerHTML = ``
                                          } else {
                                                document.getElementById('Last').innerHTML = `${res.data.date}`
                                                document.getElementById("LastEmails").innerHTML = res.data.emails.replaceAll(",", "<br>")
                                          }
                                          document.getElementById("DateExpirationSystem").innerHTML = dataRegister.dateExpirationSystem
                                          document.getElementById('NameProyectR').innerHTML = `Proyecto: ${dataRegister.nameProject}`
                                          document.getElementById('lastby').innerHTML = `${dataRegister.user}`
                                          document.getElementById('lastdateby').innerHTML = `${dataRegister.dateUser}`
                                          document.getElementById("Landlord").value = dataRegister.landlord
                                          document.getElementById("Type").value = dataRegister.type
                                          TypeDiv()
                                          document.getElementById("Card").value = dataRegister.card
                                          document.getElementById("NameProject").value = dataRegister.nameProject
                                          document.getElementById("Region").value = dataRegister.region
                                          document.getElementById("ProvinceID").value = dataRegister.provinceID
                                          document.getElementById("Address").value = dataRegister.address
                                          document.getElementById("Area").value = dataRegister.area
                                          document.getElementById("Unit").value = dataRegister.unit
                                          document.getElementById("Classification").value = dataRegister.classification
                                          document.getElementById("Parcel").value = dataRegister.parcel
                                          document.getElementById("DC").value = dataRegister.dc
                                          document.getElementById("Observations").value = dataRegister.observation
                                          document.getElementById("DateEntry").value = editionDate(dataRegister.dateEntry)
                                          document.getElementById("Time").value = dataRegister.time
                                          document.getElementById("DateExpiration").value = editionDate(dataRegister.dateExpiration)
                                          document.getElementById("TimeDateExpiration").value = dataRegister.timeDateExpiration
                                          DateExpirationTime()
                                          document.getElementById("Status").value = dataRegister.status
                                          document.getElementById("ValueArr").value = dataRegister.valueArr
                                          document.getElementById("TimeValueArr").value = dataRegister.timeValueArr
                                          document.getElementById("ValueUnit").value = dataRegister.valueUnit
                                          document.getElementById("Currency").value = dataRegister.currency
                                          document.getElementById("ExtractionPrice3").value = dataRegister.extractionPrice3
                                          document.getElementById("ExtractionPrice").value = dataRegister.extractionPrice
                                          $('select').selectpicker('refresh');

                                          axios.get(`${url}/SDGClients/SearchByID/${dataRegister.clientsID}`, {
                                                responseType: 'json'
                                          })
                                                .then(function (res) {
                                                      document.getElementById("Identity").value = res.data.identity
                                                      document.getElementById("Tenant").value = res.data.tenant
                                                      document.getElementById("Phone").value = res.data.phone
                                                      document.getElementById("Representative").value = res.data.representative

                                                      axios.get(`${url}/SDGRegister/TrackingByID/${dataRegister.id}`, {
                                                            responseType: 'json'
                                                      })
                                                            .then(function (res) {
                                                                  document.getElementById('User').innerHTML = `Creado por: ${res.data.user}`
                                                                  document.getElementById("Createby").innerHTML = res.data.user
                                                                  document.getElementById("dateby").innerHTML = res.data.dateUser
                                                                  axios.get(`${url}/SDGDocument/Get/${dataRegister.id}`, {
                                                                        responseType: 'json'
                                                                  })
                                                                        .then(function (res) {
                                                                              var table = $('#table').DataTable({
                                                                                    //Agregando datos recibidos a aray data
                                                                                    data: res.data,

                                                                                    //Columnas de las tablas
                                                                                    columns: [
                                                                                          { data: 'name' },

                                                                                          {
                                                                                                data: 'id',
                                                                                                render: function b(data) {
                                                                                                      return '<div style="text-align: center"><button data-toggle="tooltip" title="Eliminar" data-placement="top" id="delete" class="btn btn-danger">x</button><a data-toggle="tooltip" title="Eliminar" data-placement="top" id="N' + data + '" class="btn btn-warning"><i class="bi bi-download"></i></a></div>'
                                                                                                }
                                                                                          },
                                                                                    ],
                                                                                    aLengthMenu: [[-1], ["Todos"]],

                                                                                    //Cambiando el Lenguaje por defecto a Español
                                                                                    language: {
                                                                                          "sProcessing": "Procesando...",
                                                                                          "sLengthMenu": "",
                                                                                          "sZeroRecords": "No se encontraron resultados",
                                                                                          "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                                                          "sInfo": "_START_ al _END_ de _TOTAL_ ",
                                                                                          "sInfoEmpty": "",
                                                                                          "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                                                                          "sInfoPostFix": "",
                                                                                          "sSearch": "Buscar:",
                                                                                          "sUrl": "",
                                                                                          "sInfoThousands": ",",
                                                                                          "sLoadingRecords": "Cargando...",
                                                                                          "oPaginate": {
                                                                                                "sFirst": "",
                                                                                                "sLast": "",
                                                                                                "sNext": "",
                                                                                                "sPrevious": ""
                                                                                          },
                                                                                          "oAria": {
                                                                                                "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                                                                                                "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                                                                                          }

                                                                                    }
                                                                              })
                                                                              /* $('#table tbody').on('click', 'tr', function () {
                                                                                    var data = table.row(this).data();
                                                                                    var w = window.open('about:blank');
            
                                                                                    // FireFox seems to require a setTimeout for this to work.
            
                                                                                    w.document.body.appendChild(w.document.createElement('iframe')).src = data.fileData;
                                                                                    w.document.body.style.margin = 0;
                                                                                    w.document.getElementsByTagName("iframe")[0].style.width = '100%';
                                                                                    w.document.getElementsByTagName("iframe")[0].style.height = '100%';
                                                                                    w.document.getElementsByTagName("iframe")[0].style.border = 0;
                                                                                    e.stopPropagation()
            
                                                                              }); */

                                                                              $('#table tbody').on('click', 'button', function () {
                                                                                    var data = table.row($(this).parents('tr')).data();
                                                                                    swal({
                                                                                          title: `¿Seguro que desea eliminar el documento ${data.name}?`,
                                                                                          icon: `warning`,
                                                                                          buttons: {
                                                                                                cancel: "Cancelar",
                                                                                                Ok: true

                                                                                          },
                                                                                    })
                                                                                          .then((value) => {
                                                                                                switch (value) {
                                                                                                      case "Ok":
                                                                                                            IDS.push(data.id)
                                                                                                            table
                                                                                                                  .row($(this).parents('tr'))
                                                                                                                  .remove()
                                                                                                                  .draw();
                                                                                                            break;
                                                                                                      default:
                                                                                                            break;
                                                                                                }

                                                                                          });
                                                                              });

                                                                              $('#table tbody').on('click', 'a', function () {
                                                                                    var action = this.id;
                                                                                    var data = table.row($(this).parents('tr')).data();

                                                                                    document.getElementById(action).href = data.fileData
                                                                                    document.getElementById(action).download = data.name
                                                                                    e.stopPropagation()

                                                                              });
                                                                        })
                                                            })
                                                })
                                    })
                        })
            }

            function save() {
                  var input = document.getElementById('file_upload')
                  var files = input.files;
                  var Identity = document.getElementById("Identity").value
                  var Tenant = document.getElementById("Tenant").value
                  var Phone = document.getElementById("Phone").value
                  var Representative = document.getElementById("Representative").value
                  var Landlord = document.getElementById("Landlord").value
                  var Type = document.getElementById("Type").value
                  var Card = document.getElementById("Card").value
                  var NameProject = document.getElementById("NameProject").value
                  var MaterialType = document.getElementById("MaterialType").value
                  var Region = document.getElementById("Region").value
                  var ProvinceID = +document.getElementById("ProvinceID").value
                  var Address = document.getElementById("Address").value
                  var Area = +document.getElementById("Area").value
                  var Unit = document.getElementById("Unit").value
                  var Classification = document.getElementById("Classification").value
                  var Parcel = document.getElementById("Parcel").value
                  var DC = document.getElementById("DC").value
                  var Status = document.getElementById("Status").value
                  var Observations = document.getElementById("Observations").value
                  var DateEntry = document.getElementById("DateEntry").value
                  var Time = +document.getElementById("Time").value
                  var DateExpiration = document.getElementById("DateExpiration").value
                  var TimeDateExpiration = document.getElementById("TimeDateExpiration").value
                  var TimeValueArr = document.getElementById("TimeValueArr").value
                  var ValueArr = +document.getElementById("ValueArr").value
                  var ValueUnit = +document.getElementById("ValueUnit").value
                  var Currency = document.getElementById("Currency").value
                  var ExtractionPrice = document.getElementById("ExtractionPrice").value
                  var ExtractionPrice3 = document.getElementById("ExtractionPrice3").value
                  if (Identity == "" ||
                        Tenant == "" ||
                        Landlord == "" ||
                        Type == "" ||
                        Card == "" ||
                        NameProject == "" ||
                        Address == "" ||
                        DateEntry == "" ||
                        Time == "" ||
                        DateExpiration == "" ||
                        TimeDateExpiration == "" ||
                        Currency == "" ||
                        ValueArr == "" ||
                        TimeValueArr == "" ||
                        ValueUnit == "") {
                        swal({
                              title: "Valor Nulo",
                              text: "Los * señalados son campos obligatorios",
                              icon: "warning",
                        });
                  } else {
                        axios.post(`${url}/SDGClients/Post`, {
                              Identity: Identity,
                              Tenant: Tenant,
                              Phone: Phone,
                              Representative: Representative,
                        }).then(function (response) {
                              axios.put(`${url}/SDGRegister/Put/${Link}`, {
                                    ID: +Link,
                                    Type: Type,
                                    Card: Card,
                                    Code: Code,
                                    Landlord: Landlord,
                                    Address: Address,
                                    Region: Region,
                                    NameProject: NameProject,
                                    MaterialType: MaterialType,
                                    DateEntry: DateEntry,
                                    Time: Time,
                                    DateExpiration: DateExpiration,
                                    DateExpirationSystem: DateExpiration,
                                    TimeDateExpiration: TimeDateExpiration,
                                    ProvinceID: ProvinceID,
                                    Area: Area,
                                    Unit: Unit,
                                    Classification: Classification,
                                    Parcel: Parcel,
                                    DC: DC,
                                    Status: Status,
                                    Observation: Observations,
                                    Time: Time,
                                    ValueArr: ValueArr,
                                    TimeValueArr: TimeValueArr,
                                    ValueUnit: ValueUnit,
                                    Currency: Currency,
                                    ExtractionPrice: ExtractionPrice,
                                    ExtractionPrice3: ExtractionPrice3,
                                    DateUser: DateEntry,
                                    User: localStorage.getItem("User"),
                                    ClientsID: response.data
                              }).then(function () {

                                    if (IDS.length == 0)
                                          confirmDocumentLength(files, Link)
                                    else {
                                          for (var n = 0; n < IDS.length; n++) {
                                                amount++
                                                confirmDocuemnt(n, amount, files)
                                          }
                                    }

                              }).catch(function (error) {
                                    if (error.response) {
                                          swal({
                                                title: "Error de Connection - Arrendatario",
                                                text: "Contactarse con Mesa de Ayuda",
                                                icon: "error",
                                          });
                                    }
                              });
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection - Clientes",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
                  }
            }

            function confirmDocuemnt(n, amount, files) {
                  axios.delete(`${url}/SDGDocument/Delete/${IDS[n]}`, {
                  }).then(function (response) {
                        amount++
                        if (IDS.length == amount || IDS.length == 1) {
                              confirmDocumentLength(files, Link)
                        }
                  })
                  if (IDS.length == amount || IDS.length == 1) {
                        confirmDocumentLength(files, Link)
                  }
            }

            function HistoryList(id) {
                  axios.get(`${url}/SDGRegister/GetAllTrackingByID/${id}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    $('#tableHistory').DataTable({
                                          //Agregando datos recibidos a aray data
                                          data: res.data,

                                          //Columnas de las tablas
                                          columns: [
                                                { data: 'user' },
                                                { data: 'dateUser' },
                                          ],
                                          aLengthMenu: [[10], [""]],

                                          //Cambiando el Lenguaje por defecto a Español
                                          language: {
                                                "sProcessing": "Procesando...",
                                                "sLengthMenu": "",
                                                "sZeroRecords": "No se encontraron resultados",
                                                "sEmptyTable": "Ningún dato disponible en esta tabla",
                                                "sInfo": "_START_ al _END_ de _TOTAL_ ",
                                                "sInfoEmpty": "",
                                                "sInfoFiltered": "(filtrado de _MAX_ registros)",
                                                "sInfoPostFix": "",
                                                "sSearch": "Buscar:",
                                                "sUrl": "",
                                                "sInfoThousands": ",",
                                                "sLoadingRecords": "Cargando...",
                                                "oPaginate": {
                                                      "sFirst": "",
                                                      "sLast": "",
                                                      "sNext": "",
                                                      "sPrevious": ""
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

            break;
}
