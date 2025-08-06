import './index.css'

const ThumbnailItem = props=>{
    const {imageDetails, isActive, onSelectionImage} = props
    const{thumbnailUrl, thumbnailAltText} = imageDetails
    const activeClassName = isActive ? 'active-image':''
    const onSelectedImage =()=>{
        onSelectionImage(imageDetails)
    }
    return(
        <li>
            <img src={thumbnailUrl} alt={thumbnailAltText} className={`thumbnail-image ${activeClassName}`} onClick={onSelectedImage}/>
        </li>
    )
}

export default ThumbnailItem