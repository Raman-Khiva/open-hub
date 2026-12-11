package agent

import "testing"

func TestClassificationAgent(t *testing.T) {
	res, err := Agent()

	if err != nil {
		t.Fatal(err)
	}

	t.Log(res)
}
