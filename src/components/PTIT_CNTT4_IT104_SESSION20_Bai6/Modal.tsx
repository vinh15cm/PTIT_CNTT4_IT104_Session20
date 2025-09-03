import React, { useState, useRef, useEffect } from 'react';

export default function Modal() {
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    return (
        <div>
          <h2>Bai6</h2>
            <button onClick={() => setIsOpen(true)}>Mở Modal</button>
            {isOpen && (
                <div className="modal">
                    <input ref={inputRef} type="text" placeholder="Nhập dữ liệu..." />
                    <button onClick={() => setIsOpen(false)}>Đóng Modal</button>
                </div>
            )}
        </div>
    );
}