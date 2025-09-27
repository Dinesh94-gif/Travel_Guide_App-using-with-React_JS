import {
  TravelPackageListItem,
  TravelPackageImage,
  TravelPackageName,
  TravelPackageDescription,
  TravelDescriptionContainer,
} from './styledComponents'

const TravelGuidePackages = props => {
  const {TravelPackageItemDetails} = props
  const {name, imageUrl, description} = TravelPackageItemDetails

  return (
    <TravelPackageListItem>
      <TravelPackageImage src={imageUrl} alt={name} />
      <TravelDescriptionContainer>
        <TravelPackageName>{name}</TravelPackageName>
        <TravelPackageDescription>{description}</TravelPackageDescription>
      </TravelDescriptionContainer>
    </TravelPackageListItem>
  )
}

export default TravelGuidePackages
