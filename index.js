document.addEventListener('DOMContentLoaded', function(){
                const display = document.getElementById('display');
                const buttons = document.querySelectorAll('.keys input[type="button"]');

                buttons.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const val = btn.value;
                        const key = val.toLowerCase();
                        display.focus();

                        if(val === '←') {
                            if(display.selectionStart > 0) {
                                display.selectionStart = display.selectionEnd = display.selectionStart - 1;
                            }
                            return;
                        }
                        if(val === '→') {
                            if(display.selectionStart < display.value.length) {
                                display.selectionStart = display.selectionEnd = display.selectionStart + 1;
                            }
                            return;
                        }
                        if(val === '↑') {
                            let text = display.value;
                            let pos = display.selectionStart;
                            let lineStart = text.lastIndexOf('\n', pos - 1) + 1;
                            display.selectionStart = display.selectionEnd = lineStart;
                            return;
                        }
                        if(val === '↓') {
                            let text = display.value;
                            let pos = display.selectionStart;
                            let lineEnd = text.indexOf('\n', pos);
                            if(lineEnd === -1) lineEnd = text.length;
                            display.selectionStart = display.selectionEnd = lineEnd;
                            return;
                        }

                        if(key === 'backspace'){
                            if(display.selectionStart > 0) {
                                let text = display.value;
                                let start = display.selectionStart - 1;
                                display.value = text.substring(0, start) + text.substring(display.selectionStart);
                                display.selectionStart = display.selectionEnd = start;
                            }
                            return;
                        }
                        if(key === 'enter'){
                            let text = display.value;
                            let pos = display.selectionStart;
                            display.value = text.substring(0, pos) + '\n' + text.substring(pos);
                            display.selectionStart = display.selectionEnd = pos + 1;
                            return;
                        }

                        if(key === 'space' || val === 'SPACE'){
                            let text = display.value;
                            let pos = display.selectionStart;
                            display.value = text.substring(0, pos) + ' ' + text.substring(pos);
                            display.selectionStart = display.selectionEnd = pos + 1;
                            return;
                        }
                        if(key === 'delete'){
                            display.value = '';
                            display.selectionStart = display.selectionEnd = 0;
                            return;
                        }

                        if(key === 'tab'){
                            let text = display.value;
                            let pos = display.selectionStart;
                            display.value = text.substring(0, pos) + '\t' + text.substring(pos);
                            display.selectionStart = display.selectionEnd = pos + 1;
                            return;
                        }

                        const ignore = ['shift','caps lock','ctrl','alt','fn','on','delete','prt scr','home','end','pg up','pg dn'];
                        if(ignore.includes(key)) return;
                        
                        let text = display.value;
                        let pos = display.selectionStart;
                        display.value = text.substring(0, pos) + val + text.substring(pos);
                        display.selectionStart = display.selectionEnd = pos + val.length;
                    });
                });
            });
    