import React, { useRef } from 'react';

function ProductCard({ product }) {
    const { _id, title, price, images } = product;
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (y - 0.5) * -20;
        const rotateY = (x - 0.5) * 20;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        card.style.boxShadow = `${(x - 0.5) * 30}px ${(y - 0.5) * 30}px 40px rgba(0,0,0,0.15)`;
        const glare = card.querySelector('.card-glare');
        if (glare) {
            glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.3) 0%, transparent 80%)`;
        }
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        const glare = card.querySelector('.card-glare');
        if (glare) {
            glare.style.background = 'transparent';
        }
    };

    return (
        <div
            className="product-card"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="card-glare"></div>
            <div className="icons">
                <i className="fa fa-heart" aria-hidden="true"></i>
                <i className="fa fa-shopping-cart" aria-hidden="true"></i>
            </div>
            <a href={`/product/${_id}`}>
                <div className="card-image-wrap">
                    <img src={images[0]} alt="" />
                </div>
                <div className="card-info">
                    <div className="name">{title}</div>
                    <div className="price">&#8377;{price}</div>
                </div>
            </a>
        </div>
    );
}

export default ProductCard;
