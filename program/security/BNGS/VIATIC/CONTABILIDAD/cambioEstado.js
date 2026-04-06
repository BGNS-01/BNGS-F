function security() {
      axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
      })
          .then(function (res) {
              if (res.status == 200) {
                  if (res.data == 'Desvinculado') {
                      localStorage.clear();
                      window.location.replace('/index.html')
                      swal({
                          title: `Usuario Desvinculado`,
                          icon: "error"
                      })
                  } else if (res.data == 'Activo') {
                      axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                      })
                          .then(function (res) {
                              if (res.status == 200) {
                                  switch (res.data == 'C' || res.data.includes('6')) {
                                      case true:
                                          GetAll()
                                          List('DepartamentID', 'Departament')
                                          break;
                                      default:
                                          swal({
                                              title: "ESTE SISTEMA NO LE CORRESPONDE",
                                              text: "Comuniquese con el Administrador",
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
                                          break;
                                  }
                              }
                          })
                  }
              }
          })
  }
  
  function report() {
      axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
      })
          .then(function (res) {
              if (res.status == 200) {
                  if (res.data == 'Desvinculado') {
                      localStorage.clear();
                      window.location.replace('/index.html')
                      swal({
                          title: `Usuario Desvinculado`,
                          icon: "error"
                      })
                  } else if (res.data == 'Activo') {
                      axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                      })
                          .then(function (res) {
                              if (res.status == 200) {
                                  switch (res.data == 'C' || res.data.includes('/') || res.data.includes('~')) {
                                      case true:
                                          GetAll('GetAll')
                                          List('DepartamentID', 'Departament')
                                          break;
                                      default:
                                          swal({
                                              title: "ESTE SISTEMA NO LE CORRESPONDE",
                                              text: "Comuniquese con el Administrador",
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
                                          break;
                                  }
                              }
                          })
                  }
              }
          })
  }
  
  