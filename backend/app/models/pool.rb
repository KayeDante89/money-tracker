class Pool < ApplicationRecord
	has_many :spendings, dependent: :destroy

	def total_spent
		if association(:spendings).loaded?
			spendings.sum { |spending| spending.amount.to_d }
		else
			spendings.sum(:amount)
		end
	end
end
