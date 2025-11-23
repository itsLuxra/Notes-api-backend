const mapDbToModel = ({
  id,
  title,
  body,
  tags,
  createdAt,
  updatedAt,
}) => ({
  id,
  title,
  body,
  tags,
  createdAt:  createdAt,
  updatedAt: updatedAt,
});

module.exports = { mapDbToModel };