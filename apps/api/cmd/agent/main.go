package main

import (
	"log"
)

func main() {
	res, err := Agent()

	if err != nil {
		log.Println(err)
	}

	log.Printf("Successful groq reponse RES: %s", res)
}
