switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            function saveData(ProvinceID, MunicipalityID, SectorID, Sector, Parcel, DC, Area, Ocupation, EstimatedCost, Status, Use, User, DateN, Initial, Conclusion, Photo1, Photo2, Photo3, Photo4, Photo5, Photo6, Photo7, Name, MunicipalDistrictID, Note) {
                  switch (true) {
                        case  Name == '':
                              swal({
                                    title: "Campos Vacíos",
                                    text: "Rellene los Campos para continuar",
                                    icon: "warning",
                              });
                              break;
                        default:

                              axios.get(`${url}/CARegisters/LastCode`, {
                                    responseType: 'json'
                              })
                                    .then(function (res) {
                                          var Code = res.data
                                          axios.post(`${url}/CARegisters/Post`, {
                                                Code: Code,
                                                ProvinceID: ProvinceID,
                                                MunicipalityID: MunicipalityID,
                                                SectorID: SectorID,
                                                Parcel: Parcel,
                                                DC: DC,
                                                Area: Area,
                                                Ocupation: Ocupation,
                                                EstimatedCost: EstimatedCost,
                                                Status: Status,
                                                Use: Use,
                                                User: User,
                                                Date: DateN,
                                                Initial: Initial,
                                                Conclusion: Conclusion,
                                                Photo1: Photo1,
                                                Photo2: Photo2,
                                                Photo3: Photo3,
                                                Photo4: Photo4,
                                                Photo5: Photo5,
                                                Photo6: Photo6,
                                                Photo7: Photo7,
                                                Name: Name,
                                                MunicipalDistrictID: MunicipalDistrictID,
                                                Nota: Note,
                                                ActualDate: DateN,
                                          }).then(function (response) {
                                                axios.post(`${url}/CATrackings/Post`, {
                                                      Code: Code,
                                                      Note: '',
                                                      ProvinceID: ProvinceID,
                                                      MunicipalityID: MunicipalityID,
                                                      Sector: Sector,
                                                      Parcel: Parcel,
                                                      DC: DC,
                                                      Area: Area,
                                                      Ocupation: Ocupation,
                                                      EstimatedCost: EstimatedCost,
                                                      Status: Status,
                                                      Use: Use,
                                                      User: User,
                                                      Date: DateN,
                                                      Initial: Initial,
                                                      Conclusion: Conclusion,
                                                      ActualDate: DateN,
                                                      Name: Name,
                                                      MunicipalDistrictID: MunicipalDistrictID,
                                                      Nota: Note,
                                                }).then(function (response) {
                                                      debugger
                                                      window.location.replace('/view/BNGS/CA/List.html')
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
                                    })

                              break;
                  }
            }

            break;
}