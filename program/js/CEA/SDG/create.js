switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            List("ProvinceID", "CEAProvince")
            UnitList("Unit", "CEAUnit")
            StatusListVencidos()

            function save() {
                  var Code = 0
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
                              axios.get(`${url}/SDGRegister/LastCode`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {
                                          Code = res.data
                                          axios.post(`${url}/SDGRegister/Post`, {
                                                Type: Type,
                                                Card: Card,
                                                Code : Code,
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
                                          }).then(function (response) {
                                                confirmDocumentLength(files, response.data)
                                          }).catch(function (error) {
                                                if (error.response) {
                                                      swal({
                                                            title: "Error de Connection - Arrendatario",
                                                            text: "Contactarse con Mesa de Ayuda",
                                                            icon: "error",
                                                      });
                                                }
                                          });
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
            
            break;
}