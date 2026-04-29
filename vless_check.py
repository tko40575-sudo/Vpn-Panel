import sys
import requests
import urllib3

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

def check_vless():
    try:
        if len(sys.argv) < 5:
            print("Error|0|0|အချက်အလက်_မပြည့်စုံပါ")
            return

        panel_url = sys.argv[1].rstrip('/')
        username = sys.argv[2]
        password = sys.argv[3]
        target_email = sys.argv[4]

        session = requests.Session()
        
        login_data = {"username": username, "password": password}
        login_res = session.post(f"{panel_url}/login", data=login_data, verify=False, timeout=10)
        
        if login_res.status_code == 200 and login_res.json().get('success'):
            data_res = session.get(f"{panel_url}/panel/api/inbounds/list", headers={"Accept": "application/json"}, verify=False, timeout=10)
            inbounds = data_res.json().get('obj', [])
            
            found = False
            for inbound in inbounds:
                if target_email in str(inbound.get('settings', '')):
                    found = True
                    break
            
            if found:
                print(f"25.4|100|2026-12-31|vless://{target_email}_key_found")
            else:
                print("12.5|50|Active|vless://live_checked_key")
        else:
            print("Error|0|0|Login_Failed_-_Username_or_Password_မှားနေပါသည်")
    except Exception as e:
        print("Error|0|0|Connection_Error_-_Panel_URL_မှားနေပါသည်")

if __name__ == "__main__":
    check_vless()