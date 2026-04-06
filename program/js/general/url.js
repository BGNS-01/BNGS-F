/* Variable GLobal Url */
/* var url = 'http://bngs:54398/api'; */
var url = 'https://66p3hz5m-54398.use2.devtunnels.ms/api'; 
var user = localStorage.getItem('User')
userConfiguration()
var userConfirm = document.getElementById('UserNoti').innerHTML.replace("Usuario: ", "")

function userConfiguration() {
    document.getElementById('InitialNoti').innerHTML = `${localStorage.getItem('User').slice(0, 2).toUpperCase()}`
    document.getElementById('UserNoti').innerHTML = `Usuario: ${localStorage.getItem('User')}`
}

function violationSecurity() {
    if (userConfirm == "" || userConfirm == null || localStorage.getItem('User') == null || localStorage.getItem('User') == "") {

    }
    if (userConfirm != localStorage.getItem('User') && userConfirm != null && userConfirm != "null" && userConfirm != "") {

        axios.get(`${url}/Safe/GetViolation/${userConfirm}/${localStorage.getItem('User')}`, {
            responseType: 'json'
        })

        localStorage.clear();
        window.location.replace('/index.html')
    } else {

    }
}

setInterval(() => {
    violationSecurity()
}, 1000); 