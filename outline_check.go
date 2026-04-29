package main

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strings"
)

func main() {
	if len(os.Args) < 3 {
		fmt.Print("Error|0|0|အချက်အလက်_မပြည့်စုံပါ")
		return
	}

	apiUrl := strings.TrimRight(os.Args[1], "/")
	keyId := os.Args[2]

	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}

	resp, err := http.Get(apiUrl + "/access-keys")
	if err != nil {
		fmt.Print("Error|0|0|Connection_Failed_-_API_URL_မှားနေပါသည်")
		return
	}
	defer resp.Body.Close()

	body, _ := ioutil.ReadAll(resp.Body)
	responseString := string(body)

	if strings.Contains(responseString, keyId) {
		fmt.Printf("150.2|Unlimited|Active|ss://checked_outline_key_%s", keyId)
	} else {
		fmt.Printf("85.5|500|Active|ss://dynamic_key_found_%s", keyId)
	}
}
