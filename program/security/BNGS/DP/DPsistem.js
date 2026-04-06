
function security() {
      axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.status == 200) {
                        if (res.data == 'Inactivo') {
                              localStorage.clear();
                              window.location.replace('/index.html')
                              swal({
                                    title: `Usuario Inactivo`,
                                    icon: "error"
                              })
                        } else if (res.data == 'Activo') {
                              departament()
                              axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                              })
                                    .then(function (res) {
                                          switch (res.data.includes('C') || res.data.includes('WW')) {
                                                case true:
                                                      document.getElementById("asign").hidden = false
                                                      userConfiguration()
                                                      Get()
                                                      break;
                                                default:
                                                      document.getElementById("asign").hidden = true
                                                      userConfiguration()
                                                      Get()
                                                      break;
                                          }
                                    })
                        }
                  }
            })
}

function departament() {
      axios.get(`${url}/Register/GetDepartament/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.status == 200) {
                        document.getElementById('dep').innerHTML = res.data
                        axios.get(`${url}/Departament/GetID/${res.data}`, {
                        })
                              .then(function (res) {
                                    DepartamentActual = res.data
                              })
                  }
            })
}
