class Collection < ApplicationRecord
  has_many :spendings, dependent: :destroy

  PERIOD_DAYS = { 'daily' => 1, 'weekly' => 7, 'fortnightly' => 14, 'monthly' => 30 }
  COLLECTION_TYPES = %w[budget savings_target]

  validates :collection_type, inclusion: { in: COLLECTION_TYPES }

  def amount_left
    amount - total_spent
  end

  def progress
    return 0 if amount.to_f.zero?
    ((total_spent / amount.to_f) * 100).round(2)
  end

  def days_left
    return nil unless start_date && period
    days = PERIOD_DAYS[period.downcase] || 0
    end_date = start_date + days
    [(end_date - Date.today).to_i, 0].max
  end

  def end_date
    return nil unless start_date && period
    days = PERIOD_DAYS[period.downcase] || 0
    start_date + days
  end

  def rollover_if_needed
    return unless end_date && Date.today > end_date
    # Only rollover if there isn't already a new collection for the next period
    next_start = end_date
    next_collection = Collection.find_by(title: title, period: period, start_date: next_start)
    unless next_collection
      Collection.create!(title: title, amount: amount, period: period, start_date: next_start)
    end
  end

  private

  def total_spent
    if association(:spendings).loaded?
      spendings.sum { |spending| spending.amount.to_d }
    else
      spendings.sum(:amount)
    end
  end
end
