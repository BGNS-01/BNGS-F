switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            //Variables Generales
            var DateA = new Date()
            var Day = ''
            var Month = ''
            var DepartamentActual = ""
            var Pdf

            introduction()

            //Inicio
            function introduction() {
                  openCreate()
                  date()
                  document.getElementById("EmployedDIV").hidden = true
                  List('Services', "Service")
                  List('Departament', "Departament")
                  security2()
            }

            function openCreate() {
                  axios.get(`${url}/Register/GetDepartament/${localStorage.getItem("User")}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              DepartamentActual = res.data
                        })
            }

            //create Post - Correspondencia
            function create() {
                  waiting()
                  var Date = DateA
                  var DateC = `${Day}-${Month}-${DateA.getFullYear()}`
                  var DateFinalization = "0001-01-01"
                  var DateComunication = "0001-01-01"
                  var DateF = "0001-01-01"
                  var DateCom = "0001-01-01"
                  var Representative = ""
                  var Sender = ""
                  var Body = document.getElementById('Body').value
                  var text = document.forms[0].Body.value;
                  Body = text.replace(/\r?\n/g, '<br />');
                  var Reference = ""
                  var Name = ""
                  var Identity = ""
                  var Subject = document.getElementById('Subject').value
                  var NoTrade = ""
                  var Annexed = ""
                  var TypeInput = document.getElementById('TypeInput').value
                  var Observations = document.getElementById('Observations').value
                  var ServiceID = 0
                  var User = localStorage.getItem('User')
                  var State = 'Enviado'
                  var Requirements = ""
                  var Category = 'Finalizado'
                  var TypeDocument = 'ENTRADA'
                  var DocumentLocation = DepartamentActual
                  var Days = -1
                  var CodeDG = ""
                  var Checkout = document.getElementById('Checkout').value
                  var SpecificUser = document.getElementById('SpecificUser').value
                  var AddressedTo = $("#Departament option:selected").append(",").text();
                  var DepartamentID = +document.getElementById("Departament").value
                  var AddressedToID = +document.getElementById("Departament").value
                  if (SpecificUser == "" && AddressedTo != DocumentLocation) {
                        SpecificUser = "WW"
                  }


                  if (TypeInput == '' || Body == '' || DepartamentID == "" || AddressedTo == "") {
                        swal({
                              title: "Valor Nulo",
                              text: "Campos obligatorios",
                              icon: "warning",
                        });

                  }
                  else {
                        var selectedFile = document.getElementById("output").files;
                        if (selectedFile.length == 0) {
                              Pdf = ""
                              sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, 0, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout)
                        }
                        //Check File is not Empty
                        if (selectedFile.length > 0) {
                              // Select the very first file from list
                              var fileToLoad = selectedFile[0];
                              // FileReader function for read the file.
                              var fileReader = new FileReader();
                              var base64 = ''
                              // Convert data to base64
                              fileReader.readAsDataURL(fileToLoad);

                              // Onload of file read the file content
                              fileReader.onload = function (fileLoadedEvent) {
                                    base64 = fileLoadedEvent.target.result;
                                    Pdf = base64
                                    sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, 0, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout)

                              };
                        }


                  }


            }

            function sendCreate(Days, TypeInput, Name, Identity, Representative, NoTrade, No, Date, DateC, DateComunication, DateCom, DateFinalization, DateF, Subject, Annexed, Reference, Sender, Body, Observations, User, SpecificUser, State, Category, TypeDocument, DocumentLocation, AddressedTo, Requirements, CodeDG, ServiceID, Pdf, DepartamentID, AddressedToID, Checkout) {
                  axios.post(`${url}/Comunication/Post/${Days}`, {
                        TypeInput: TypeInput,
                        Name: Name,
                        Identity: Identity,
                        Representative: Representative,
                        NoTrade: NoTrade,
                        No: +No,
                        Date: Date,
                        DateC: DateC,
                        DateComunication: DateComunication,
                        DateCom: DateCom,
                        DateFinalization: DateFinalization,
                        DateF: DateF,
                        Subject: Subject,
                        Annexed: Annexed,
                        Reference: Reference,
                        Sender: Sender,
                        Body: Body,
                        Observations: Observations,
                        User: User,
                        SpecificUser: SpecificUser,
                        State: State,
                        Category: Category,
                        TypeDocument: TypeDocument,
                        DocumentLocation: DocumentLocation,
                        AddressedTo: AddressedTo,
                        AddressedToID: +AddressedToID,
                        Requirements: Requirements,
                        Checkout: Checkout,
                        CodeDG: CodeDG,
                        PDF: Pdf,
                        DepartamentID: DepartamentID,
                        ServiceID: ServiceID
                  }).then(function (res) {
                        var ComunicationID = res.data.id
                        DateFinalization = res.data.dateFinalization
                        DateF = res.data.dateF
                        axios.post(`${url}/ComunicationMonitoring/Post`, {
                              TypeInput: TypeInput,
                              Name: Name,
                              Identity: Identity,
                              Representative: Representative,
                              NoTrade: NoTrade,
                              No: +No,
                              Date: Date,
                              DateC: DateC,
                              DateComunication: DateComunication,
                              DateCom: DateCom,
                              DateFinalization: DateFinalization,
                              DateF: DateF,
                              Subject: Subject,
                              Reference: Reference,
                              Annexed: Annexed,
                              Sender: Sender,
                              Body: Body,
                              Observations: Observations,
                              User: User,
                              SpecificUser: SpecificUser,
                              State: State,
                              Category: Category,
                              TypeDocument: TypeDocument,
                              DocumentLocation: DocumentLocation,
                              AddressedTo: AddressedTo,
                              Requirements: Requirements,
                              Checkout: Checkout,
                              CodeDG: CodeDG,
                              PDF: '',
                              ServiceID: ServiceID,
                              DepartamentID: DepartamentID,
                              ComunicationID: +ComunicationID,
                              AddressedToID: +AddressedToID,
                        }).then(function (response) {
                              axios.post(`${url}/ComunicationTrackings/Post`, {
                                    TypeInput: TypeInput,
                                    Name: Name,
                                    Identity: Identity,
                                    Representative: Representative,
                                    NoTrade: NoTrade,
                                    No: +No,
                                    Date: Date,
                                    DateC: DateC,
                                    DateComunication: DateComunication,
                                    Reference: Reference,
                                    DateCom: DateCom,
                                    DateFinalization: DateFinalization,
                                    Body: Body,
                                    DateF: DateF,
                                    Subject: Subject,
                                    Annexed: Annexed,
                                    Sender: Sender,
                                    Observations: Observations,
                                    User: User,
                                    SpecificUser: SpecificUser,
                                    State: State,
                                    Category: Category,
                                    TypeDocument: TypeDocument,
                                    DocumentLocation: DocumentLocation,
                                    AddressedTo: AddressedTo,
                                    Requirements: Requirements,
                                    Checkout: Checkout,
                                    CodeDG: CodeDG,
                                    PDF: Pdf,
                                    ServiceID: ServiceID,
                                    DepartamentID: DepartamentID,
                                    ComunicationID: +ComunicationID,
                                    AddressedToID: +AddressedToID
                              }).then(function (response) {
                                    axios.post(`${url}/ComunicationHistory/Post`, {
                                          Date: Date,
                                          DateC: DateC,
                                          Subject: Subject,
                                          User: User,
                                          SpecificUser: SpecificUser,
                                          State: State,
                                          Category: Category,
                                          DocumentLocation: DocumentLocation,
                                          AddressedTo: AddressedTo,
                                          ComunicationID: +ComunicationID,
                                    }).then(function (response) {
                                          debugger
                                          window.location.replace('./Received.html')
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

            document.getElementById('Departament').addEventListener("change", function (event) {
                  if ($("#Departament option:selected").text() == DepartamentActual) {
                        employedList(document.getElementById('Departament').value)
                        document.getElementById("EmployedDIV").hidden = false
                  }
            });

            function Get() {
                  //Request Get Datatable
                  axios.get(`${url}/ComunicationTrackings/Received/${localStorage.getItem("User")}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    IDLength = res.data.length
                                    document.getElementById("ReceivedLength").innerHTML = res.data.length

                              }
                        })
            }

            function GetDespacho() {
                  axios.get(`${url}/ComunicationTrackings/Despacho/${localStorage.getItem("User")}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              if (res.status == 200) {
                                    IDLength = res.data.length
                                    document.getElementById("DespachoLength").innerHTML = res.data.length

                              }
                        })
            }

            setInterval(() => {
                  Get()
                  GetDespacho()
            }, 30000);

            break;
}