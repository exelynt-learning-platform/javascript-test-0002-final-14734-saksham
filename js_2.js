var n = 5;

for (var i = n; i >= 1; i--) {
    var line = "";
    
    for (var j = 1; j <= n - i; j++) {
        line = line + " ";
    }
    
    for (var j = 1; j <= i; j++) {
        if (j == 1) {
            line = line + "1 ";
        } else if (j == i) {
            line = line + "1 ";
        } else {
            if (i == n) {
                if (j == 2) {
                    line = line + "4 ";
                } else if (j == 3) {
                    line = line + "6 ";
                } else if (j == 4) {
                    line = line + "4 ";
                }
            } else if (i == n - 1) {
                if (j == 2) {
                    line = line + "3 ";
                } else if (j == 3) {
                    line = line + "3 ";
                }
            } else if (i == n - 2) {
                if (j == 2) {
                    line = line + "2 ";
                }
            } else if (i == n - 3) {
                if (j == 2) {
                    line = line + "1 ";
                }
            }
        }
    }
    
    console.log(line);
}
