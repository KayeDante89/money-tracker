class Spending < ApplicationRecord
  belongs_to :collection, optional: true
  belongs_to :pool, optional: true
  belongs_to :person

  validate :has_collection_or_pool

  private

  def has_collection_or_pool
    return if collection_id.present? || pool_id.present?

    errors.add(:base, "Spending must belong to a collection or pool")
  end
end
